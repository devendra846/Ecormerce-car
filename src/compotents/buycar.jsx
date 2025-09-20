import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/buycar.css";

const allCars = [
  { id: 1, name: "BMW", year: 2023, km: 100, price: "$390,900", color:"Black", condition: "New", type: "Automatic", electric: false, online: true, img: "https://static0.topspeedimages.com/wordpress/wp-content/uploads/2023/01/befunky-design.jpg?q=49&fit=crop&w=825&dpr=2" },
  { id: 2, name: "BMW X7", year: 2024, km: 100, price: "$320,900", color:"Black", condition: "New", type: "Automatic", electric: true, online: true, img: "https://cdn.motor1.com/images/mgl/Ae7qN/s1/bmw-x7-dirt-edition-by-manhart.jpg" },
  { id: 3, name: "Lamborghini", year: 2025, km: 100, price: "$350,900", color:"Red", condition: "New", type: "Automatic", electric: false, online: true, img: "https://images.unsplash.com/photo-1566473965997-3de9c817e938?fm=jpg&q=60&w=3000" },
  { id: 4, name: "Ferrari", year: 2024, km: 50, price: "$590,900", color:"Yellow", condition: "Used", type: "Automatic", electric: false, online: false, img: "https://etimg.etb2bimg.com/photo/101380711.cms" },
  { id: 5, name: "Ferrari SF90", year: 2025, km: 50, price: "$290,900", color:"Black", condition: "New", type: "Automatic", electric: true, online: true, img: "https://img.sm360.ca/ir/w640/images/inventory/decarie-motors/ferrari/sf90/2024/34113692/34113692_01727_b6cf5fa9f52f341692168bf4b7a0a04c.jpg" },
  { id: 6, name: "Bugatti", year: 2022, km: 50, price: "$490,900", color:"Grey", condition: "New", type: "Manual", electric: false, online: false, img: "https://static.wixstatic.com/media/6a6a9d_b577a3d8d06d4424b81015a059a5c5f9~mv2.jpg" },
  { id: 7, name: "Lamborghini Huracan", year: 2021, km: 200, price: "$490,900", color:"Grey", condition: "Used", type: "Automatic", electric: false, online: true, img: "https://upload.wikimedia.org/wikipedia/commons/0/07/Geneva_MotorShow_2013_-_Lamborghini_Veneno_1.jpg" },
  { id: 8, name: "Ferrari", year: 2024, km: 200, price: "$450,900", color:"Black", condition: "New", type: "Automatic", electric: true, online: true, img: "https://prestigeluxuryrentals.com/wp-content/uploads/2024/05/ferrari-rivalry-5.jpeg" },
  { id: 9, name: "Lamborghini", year: 2022, km: 200, price: "$350,900", color:"Grey", condition: "New", type: "Automatic", electric: false, online: false, img: "https://www.supercars.net/blog/wp-content/uploads/2024/10/Lamborghini-Current-Models-1465x750.png" },
  { id: 10, name: "Rolls-Royce", year: 2022, km: 150, price: "$450,900", color:"Green", condition: "Used", type: "Manual", electric: false, online: true, img: "https://lh3.googleusercontent.com/8-GvvQgAn-5e11_c5VtR0Te0aAwZ-69SlRZGwZIsdS3kNtMctyxklrOM_BKne1FFmN_t5xoVp1rJR5_I3eKPw0Qrn3qeRMcdVzaMtumi1kSIgg=s750" },
  { id: 11, name: "Rolls-Royce Rose", year: 2024, km: 150, price: "$650,900", color:"Red", condition: "New", type: "Manual", electric: true, online: true, img: "https://5.imimg.com/data5/SELLER/Default/2024/10/457200912/HP/EO/HB/232825406/screenshot-2024-10-09-140423-1.png" },
  { id: 12, name: "Lamborghini 400GT", year: 2025, km: 150, price: "$620,900", color:"Black", condition: "New", type: "Manual", electric: false, online: true, img: "https://i.pinimg.com/736x/db/b2/ea/dbb2ea84c95e0ae0bcab85b7d944b85b.jpg" },
];

function Pagination({ totalCars, carsPerPage, currentPage, setCurrentPage }) {
  const totalPages = Math.ceil(totalCars / carsPerPage);
  return (
    <div className="pagination">
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i + 1}
          className={currentPage === i + 1 ? "active" : "active1"}
          onClick={() => setCurrentPage(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}

export default function BuyCar() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortCar, setSortCar] = useState("");
  const [filters, setFilters] = useState({
    condition: [],
    brand: [],
    online: false,
    electric: false,
    colors: [],
    minVal: 200000,
    maxVal: 700000,
  });
  const [draftFilters, setDraftFilters] = useState(filters);

  const [sidebarOpen, setSidebarOpen] = useState(false); 
  const [selectedCar, setSelectedCar] = useState(null); 
  const minGap = 50000;
  const sliderMinValue = 0;
  const sliderMaxValue = 700000;
  const navigate = useNavigate();
  const handleClick = () => navigate("/cardetails");

  const applyFilters = () => {
    setFilters(draftFilters);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    const reset = {
      condition: [],
      brand: [],
      online: false,
      electric: false,
      colors: [],
      minVal: sliderMinValue,
      maxVal: sliderMaxValue,
    };
    setDraftFilters(reset);
    setFilters(reset);
    setSearchTerm("");
    setSortCar("");
    setCurrentPage(1);
  };

  const slideMin = (e) => {
    if (draftFilters.maxVal - e.target.value >= minGap) {
      setDraftFilters({ ...draftFilters, minVal: parseInt(e.target.value) });
    }
  };
  const slideMax = (e) => {
    if (e.target.value - draftFilters.minVal >= minGap) {
      setDraftFilters({ ...draftFilters, maxVal: parseInt(e.target.value) });
    }
  };

  const toggleArrayFilter = (key, value) => {
    setDraftFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((f) => f !== value)
        : [...prev[key], value],
    }));
  };

  useEffect(() => {
  const rangeInputs = document.querySelectorAll(".range-slider input");
  const sliderTrack = document.querySelector(".slider-track");
  const sliderMaxValue = 700000; 

  function fillColor() {
    let percent1 = (draftFilters.minVal / sliderMaxValue) * 100;
    let percent2 = (draftFilters.maxVal / sliderMaxValue) * 100;
    sliderTrack.style.left = percent1 + "%";
    sliderTrack.style.right = (100 - percent2) + "%";
  }

  fillColor();

  rangeInputs.forEach((input) => {
    input.addEventListener("input", fillColor);
  });

  return () => {
    rangeInputs.forEach((input) => {
      input.removeEventListener("input", fillColor);
    });
  };
}, [draftFilters.minVal, draftFilters.maxVal]);

  const filteredCars = allCars.filter((car) => {
    const price = parseInt(car.price.replace(/[$,]/g, ""), 10);
    const matchesSearch = car.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCondition = filters.condition.length === 0 || filters.condition.includes(car.condition);
    const matchesBrand = filters.brand.length === 0 || filters.brand.includes(car.name) || filters.brand.includes(car.name.split(" ")[0]);
    const matchesColor = filters.colors.length === 0 || filters.colors.includes(car.color);
    const matchesOnline = !filters.online || car.online;
    const matchesElectric = !filters.electric || car.electric;
    const matchesPrice = price >= filters.minVal && price <= filters.maxVal;

    return (
      matchesSearch &&
      matchesCondition &&
      matchesBrand &&
      matchesColor &&
      matchesOnline &&
      matchesElectric &&
      matchesPrice
    );
  });

  const sortedCars = [...filteredCars].sort((a, b) => {
    const priceA = parseInt(a.price.replace(/[$,]/g, ""), 10);
    const priceB = parseInt(b.price.replace(/[$,]/g, ""), 10);
    if (sortCar === "lowToHigh") return priceA - priceB;
    if (sortCar === "highToLow") return priceB - priceA;
    return 0;
  });

  const carsPerPage = 6;
  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = sortedCars.slice(indexOfFirstCar, indexOfLastCar);

  return (
    <div className="buycar">
      <button
        className="sidebar-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? "Close Filters ✖" : "Show Filters ☰"}
      </button>

      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="allow">
          <b>Online Purchase</b>
          <label className="switch">
            <input
              type="checkbox"
              checked={draftFilters.online}
              onChange={() =>
                setDraftFilters({ ...draftFilters, online: !draftFilters.online })
              }
            />
            <div className="slider"></div>
          </label>
        </div>

        <div className="allow1">
          <b>Electric Vehicle</b>
          <label className="switch">
            <input
              type="checkbox"
              checked={draftFilters.electric}
              onChange={() =>
                setDraftFilters({ ...draftFilters, electric: !draftFilters.electric })
              }
            />
            <div className="slider2"></div>
          </label>
        </div>

        <div className="condition">
          <b>Condition:</b> <br />
          <label>
            <input
              type="checkbox"
              onChange={() => toggleArrayFilter("condition", "New")}
              checked={draftFilters.condition.includes("New")}
            />{" "}
            New
          </label>
          <br />
          <label>
            <input
              type="checkbox"
              onChange={() => toggleArrayFilter("condition", "Used")}
              checked={draftFilters.condition.includes("Used")}
            />{" "}
            Used
          </label>
        </div>

        <div className="condition">
          <b>Colors:</b> <br />
          {["Red", "Blue", "Yellow", "Black", "Grey", "Green"].map((color) => (
            <label key={color}>
              <input
                type="checkbox"
                checked={draftFilters.colors.includes(color)}
                onChange={() => toggleArrayFilter("colors", color)}
              />
              {color}
              <br />
            </label>
          ))}
        </div>

        <div className="double-slider-box">
          <div className="input-box">
            <div className="min-box">
              <input
                type="number"
                value={draftFilters.minVal}
                onChange={(e) =>
                  setDraftFilters({ ...draftFilters, minVal: parseInt(e.target.value) })
                }
                className="min-input"
                min={sliderMinValue}
                max={draftFilters.maxVal - minGap}
              />
            </div>
            <div className="max-box">
              <input
                type="number"
                value={draftFilters.maxVal}
                onChange={(e) =>
                  setDraftFilters({ ...draftFilters, maxVal: parseInt(e.target.value) })
                }
                className="max-input"
                min={draftFilters.minVal + minGap}
                max={sliderMaxValue}
              />
            </div>
          </div>
          <div className="range-slider">
            <div className="slider-track"></div>
            <input
              type="range"
              min={sliderMinValue}
              max={sliderMaxValue}
              value={draftFilters.minVal}
              onChange={slideMin}
              className="min-val"
            />
            <input
              type="range"
              min={sliderMinValue}
              max={sliderMaxValue}
              value={draftFilters.maxVal}
              onChange={slideMax}
              className="max-val"
            />
          </div>
        </div>

        <div className="condition">
          <b>Brand:</b> <br />
          {["BMW", "Bugatti", "Lamborghini", "Ferrari", "Rolls-Royce"].map(
            (brand) => (
              <label key={brand}>
                <input
                  type="checkbox"
                  checked={draftFilters.brand.includes(brand)}
                  onChange={() => toggleArrayFilter("brand", brand)}
                />{" "}
                {brand}
                <br />
              </label>
            )
          )}
        </div>

        <div className="filter-buttons">
          <button className="apply-btn" onClick={applyFilters}>
            Apply All
          </button>
          <button className="reset-btn" onClick={resetFilters}>
            Reset All
          </button>
        </div>
      </div>

      <div className="head">
        <div className="buy">
          <input
            type="text"
            placeholder="Search your Dream Car"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
          <button className="searchbt">Search</button>

          <select
            className="buy1"
            onChange={(e) => setSortCar(e.target.value)}
            value={sortCar}
          >
            <option value="">Sort by Price</option>
            <option value="highToLow">Price: High To Low</option>
            <option value="lowToHigh">Price: Low To High</option>
          </select>
        </div>

        <div className="cardscar">
          {currentCars.length > 0 ? (
            currentCars.map((car) => (
              <div className="cardcar" key={car.id}>
                <img src={car.img} alt={car.name} />
                <h4>{car.name}</h4>
                <h3>{car.condition}</h3>
                <p>
                  {car.year} • {car.km} km • {car.type}
                </p>
                <h2>{car.price}</h2>
                <button className="btncar" onClick={() => setSelectedCar(car)}>
                  Buy Online
                </button>
              </div>
            ))
          ) : (
            <p className="no">No cars found.</p>
          )}
        </div>

        <Pagination
          totalCars={sortedCars.length}
          carsPerPage={carsPerPage}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>

      {selectedCar && (
        <div className="car-sidebar">
          <button className="close-btn" onClick={() => setSelectedCar(null)}>
            ✖
          </button>
          <img src={selectedCar.img} alt={selectedCar.name} />
          <h2>{selectedCar.name}</h2>
          <p><b>Condition:</b> {selectedCar.condition}</p>
          <p><b>Year:</b> {selectedCar.year}</p>
          <p><b>Kilometers:</b> {selectedCar.km}km</p>
          <p><b>Color:</b> {selectedCar.color}</p>
          <p><b>Type:</b> {selectedCar.type}</p>
          <p><b>Electric:</b> {selectedCar.electric ? "Yes" : "No"}</p>
          <h3>{selectedCar.price}</h3>
          <button className="buy-btn" onClick={handleClick}>Buy Now</button>
          <button className="buy-btn1" onClick={handleClick}>Call Now</button>
          <button className="buy-btn2" onClick={handleClick}>View Details</button>
        </div>
      )}
    </div>
  );
}
