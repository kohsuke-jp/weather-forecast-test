document.getElementById("get-weather").addEventListener("click", function() {
  let cityCode = document.getElementById("city-select").value;
  let url = `https://www.jma.go.jp/bosai/forecast/data/forecast/${cityCode}.json`;

  fetch(url)
    .then(response => response.json())
    .then(function (weather) {
      let areaInfo = weather[0].timeSeries[0].areas[0];
      let tempInfo = weather[1].tempAverage.areas[0];

      document.getElementById("publishingOffice").lastElementChild.textContent = weather[0].publishingOffice;
      document.getElementById("reportDatetime").lastElementChild.textContent = weather[0].reportDatetime;
      document.getElementById("targetArea").lastElementChild.textContent = areaInfo.area.name;
      document.getElementById("today").lastElementChild.textContent = areaInfo.weathers[0];
      document.getElementById("tomorrow").lastElementChild.textContent = areaInfo.weathers[1];
      document.getElementById("dayAfterTomorrow").lastElementChild.textContent = areaInfo.weathers[2];
      document.getElementById("todayHighTemperature").lastElementChild.textContent = tempInfo.max + "℃";
      document.getElementById("todayLowTemperature").lastElementChild.textContent = tempInfo.min + "℃";
    });
});