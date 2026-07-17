"""
Website Dự Báo Thời Tiết
-------------------------
Backend Flask, sử dụng API thời tiết miễn phí Open-Meteo (https://open-meteo.com)
- Không cần đăng ký / không cần API key
- Geocoding API: chuyển tên thành phố -> tọa độ (lat, lon)
- Forecast API: lấy thời tiết hiện tại + theo giờ + theo ngày

Chạy:
    pip install -r requirements.txt
    python app.py
Sau đó mở trình duyệt: http://127.0.0.1:5000
"""

from flask import Flask, render_template, jsonify, request
import requests

app = Flask(__name__)

GEOCODE_URL = "https://geocoding-api.open-meteo.com/v1/search"
FORECAST_URL = "https://api.open-meteo.com/v1/forecast"

# Bảng ánh xạ weathercode (WMO) -> mô tả tiếng Việt + icon
WEATHER_CODES = {
    0: ("Trời quang", "sun"),
    1: ("Ít mây", "sun-cloud"),
    2: ("Có mây", "sun-cloud"),
    3: ("Nhiều mây", "cloud"),
    45: ("Sương mù", "fog"),
    48: ("Sương mù đóng băng", "fog"),
    51: ("Mưa phùn nhẹ", "drizzle"),
    53: ("Mưa phùn", "drizzle"),
    55: ("Mưa phùn dày", "drizzle"),
    56: ("Mưa phùn lạnh", "drizzle"),
    57: ("Mưa phùn lạnh dày", "drizzle"),
    61: ("Mưa nhẹ", "rain"),
    63: ("Mưa vừa", "rain"),
    65: ("Mưa to", "rain"),
    66: ("Mưa lạnh nhẹ", "rain"),
    67: ("Mưa lạnh to", "rain"),
    71: ("Tuyết nhẹ", "snow"),
    73: ("Tuyết vừa", "snow"),
    75: ("Tuyết to", "snow"),
    77: ("Hạt tuyết", "snow"),
    80: ("Mưa rào nhẹ", "rain"),
    81: ("Mưa rào vừa", "rain"),
    82: ("Mưa rào to", "rain"),
    85: ("Mưa tuyết nhẹ", "snow"),
    86: ("Mưa tuyết to", "snow"),
    95: ("Dông", "storm"),
    96: ("Dông kèm mưa đá nhẹ", "storm"),
    99: ("Dông kèm mưa đá to", "storm"),
}


def describe_code(code: int):
    return WEATHER_CODES.get(code, ("Không xác định", "cloud"))


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/search")
def api_search():
    """Tìm kiếm địa điểm theo tên (autocomplete)."""
    q = request.args.get("q", "").strip()
    if not q:
        return jsonify([])

    resp = requests.get(
        GEOCODE_URL,
        params={"name": q, "count": 5, "language": "vi", "format": "json"},
        timeout=10,
    )
    resp.raise_for_status()
    data = resp.json()

    results = []
    for place in data.get("results", []):
        results.append(
            {
                "name": place.get("name"),
                "admin1": place.get("admin1", ""),
                "country": place.get("country", ""),
                "latitude": place.get("latitude"),
                "longitude": place.get("longitude"),
            }
        )
    return jsonify(results)


@app.route("/api/weather")
def api_weather():
    """Lấy dữ liệu thời tiết theo tọa độ (lat, lon)."""
    try:
        lat = float(request.args.get("lat"))
        lon = float(request.args.get("lon"))
    except (TypeError, ValueError):
        return jsonify({"error": "Thiếu hoặc sai tọa độ (lat, lon)"}), 400

    place_name = request.args.get("name", "")

    resp = requests.get(
        FORECAST_URL,
        params={
            "latitude": lat,
            "longitude": lon,
            "current": "temperature_2m,relative_humidity_2m,apparent_temperature,"
                       "weathercode,wind_speed_10m,surface_pressure",
            "hourly": "temperature_2m,weathercode,precipitation_probability",
            "daily": "weathercode,temperature_2m_max,temperature_2m_min,"
                     "precipitation_probability_max,sunrise,sunset",
            "timezone": "auto",
            "forecast_days": 7,
        },
        timeout=10,
    )
    resp.raise_for_status()
    data = resp.json()

    current = data.get("current", {})
    cur_code = current.get("weathercode", 0)
    cur_desc, cur_icon = describe_code(cur_code)

    current_out = {
        "temperature": current.get("temperature_2m"),
        "feels_like": current.get("apparent_temperature"),
        "humidity": current.get("relative_humidity_2m"),
        "wind_speed": current.get("wind_speed_10m"),
        "pressure": current.get("surface_pressure"),
        "description": cur_desc,
        "icon": cur_icon,
        "time": current.get("time"),
    }

    # 24 giờ tiếp theo (dùng cho biểu đồ)
    hourly = data.get("hourly", {})
    hourly_out = []
    times = hourly.get("time", [])[:24]
    temps = hourly.get("temperature_2m", [])[:24]
    codes = hourly.get("weathercode", [])[:24]
    pops = hourly.get("precipitation_probability", [])[:24]
    for i, t in enumerate(times):
        desc, icon = describe_code(codes[i] if i < len(codes) else 0)
        hourly_out.append(
            {
                "time": t,
                "temperature": temps[i] if i < len(temps) else None,
                "pop": pops[i] if i < len(pops) else None,
                "icon": icon,
            }
        )

    # 7 ngày tới
    daily = data.get("daily", {})
    daily_out = []
    d_times = daily.get("time", [])
    d_max = daily.get("temperature_2m_max", [])
    d_min = daily.get("temperature_2m_min", [])
    d_codes = daily.get("weathercode", [])
    d_pop = daily.get("precipitation_probability_max", [])
    for i, day in enumerate(d_times):
        desc, icon = describe_code(d_codes[i] if i < len(d_codes) else 0)
        daily_out.append(
            {
                "date": day,
                "temp_max": d_max[i] if i < len(d_max) else None,
                "temp_min": d_min[i] if i < len(d_min) else None,
                "pop": d_pop[i] if i < len(d_pop) else None,
                "description": desc,
                "icon": icon,
            }
        )

    return jsonify(
        {
            "place": place_name,
            "latitude": lat,
            "longitude": lon,
            "current": current_out,
            "hourly": hourly_out,
            "daily": daily_out,
        }
    )


if __name__ == "__main__":
    app.run(debug=True)
