"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

// Interface For datatype
interface CarData {
  carBrand: string;
  carModel: string;
  carYear: number;
  carFuel: string;
  carColor: string[];
  carPrice: number;
  carCity: string;
  carState: string;
  carEmail: string;
  carDescription: string;
  carImage: string;
}

type CarFormErrors = Partial<Record<keyof CarData, string>>;

// Array for form
const carBrands = [
  "Tata Motors",
  "Mahindra",
  "Maruti Suzuki",
  "Hyundai",
  "Kia",
  "MG",
  "Jeep",
  "BMW",
  "Mercedes-Benz",
  "Volvo",
  "Toyota",
  "Honda",
  "Audi",
];

const carFuels = ["Petrol", "Diesel", "CNG", "Electric (EV)", "Hybrid"];

const carColors = [
  "Black",
  "White",
  "Navy Blue",
  "Yellow",
  "Red",
  "Gray",
  "Custom",
];

const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const unionTerritories = [
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

const inputClass =
  "h-[50px] w-full rounded-xl border border-[#e1e9e3] bg-[#f8faf8] px-4 text-sm font-medium text-[#24342d] outline-none transition-all duration-200 placeholder:font-normal placeholder:text-[#9ba89e] hover:border-[#9bb9a5] hover:bg-white focus:border-[#27866b] focus:bg-white focus:ring-4 focus:ring-[#27866b]/10";

const labelClass =
  "mb-2.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-[#52635a]";

const sectionTitle = "text-[17px] font-bold tracking-tight text-[#24342d]";
const sectionDescription = "mt-1 text-[12px] leading-5 text-[#85938a]";
const sectionNumber =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e8f1eb] text-xs font-extrabold text-[#28745b]";
const sectionClass =
  "border-b border-[#edf1ed] px-5 py-8 sm:px-8 sm:py-9 lg:px-10";

const fuelStyles: Record<string, string> = {
  Petrol: "border-orange-200 bg-orange-50 text-orange-700",
  Diesel: "border-slate-300 bg-slate-100 text-slate-700",
  CNG: "border-green-200 bg-green-50 text-green-700",
  "Electric (EV)": "border-emerald-200 bg-emerald-50 text-emerald-700",
  Hybrid: "border-violet-200 bg-violet-50 text-violet-700",
};

const colorStyles: Record<string, string> = {
  Black: "border-slate-700 bg-slate-800 text-white",
  White: "border-slate-300 bg-white text-slate-700",
  "Navy Blue": "border-blue-200 bg-blue-100 text-blue-800",
  Yellow: "border-amber-200 bg-amber-100 text-amber-800",
  Red: "border-red-200 bg-red-100 text-red-700",
  Gray: "border-gray-300 bg-gray-200 text-gray-700",
  Custom: "border-purple-200 bg-purple-100 text-purple-700",
};

function isCarData(value: unknown): value is CarData {
  if (typeof value !== "object" || value === null) return false;

  const car = value as Record<string, unknown>;

  return (
    typeof car.carBrand === "string" &&
    typeof car.carModel === "string" &&
    typeof car.carYear === "number" &&
    typeof car.carFuel === "string" &&
    Array.isArray(car.carColor) &&
    car.carColor.every((color: unknown) => typeof color === "string") &&
    typeof car.carPrice === "number" &&
    typeof car.carCity === "string" &&
    typeof car.carState === "string" &&
    typeof car.carEmail === "string" &&
    typeof car.carDescription === "string" &&
    typeof car.carImage === "string"
  );
}


export default function Home() {
  // State fo all feilds
  const [carBrand, setCarBrand] = useState("");
  const [carModel, setCarModel] = useState("");
  const [carYear, setCarYear] = useState(0);
  const [carFuel, setCarFuel] = useState("");
  const [carColor, setCarColor] = useState<string[]>([]);
  const [carPrice, setCarPrice] = useState(0);
  const [carCity, setCarCity] = useState("");
  const [carState, setCarState] = useState("");
  const [carEmail, setCarEmail] = useState("");
  const [carDescription, setCarDescription] = useState("");
  const [carImage, setCarImage] = useState("");

  const [error, setError] = useState<CarFormErrors>({});
  const [allCarData, setAllCarData] = useState<CarData[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
 
  useEffect(() => {
    let isActive = true;

    Promise.resolve().then(() => {
      if (!isActive) return;

      try {
        const savedCarData = window.localStorage.getItem("allCarData");

        if (savedCarData) {
          const parsedData: unknown = JSON.parse(savedCarData);

          if (Array.isArray(parsedData)) {
            const validCars = parsedData.filter(isCarData);
            setAllCarData(validCars);
          }
        }
      } catch (loadError) {
        console.error("Unable to load vehicle records:", loadError);
      } finally {
        setIsDataLoaded(true);
      }
    });

    return () => {
      isActive = false;
    };
  }, []);

  // Save all data
  useEffect(() => {
    if (!isDataLoaded) return;

    try {
      window.localStorage.setItem("allCarData", JSON.stringify(allCarData));
    } catch (saveError) {
      console.error("Unable to save vehicle records:", saveError);
    }
  }, [allCarData, isDataLoaded]);

  // Reset form
  const resetForm = () => {
    setCarBrand("");
    setCarModel("");
    setCarYear(0);
    setCarFuel("");
    setCarColor([]);
    setCarPrice(0);
    setCarCity("");
    setCarState("");
    setCarEmail("");
    setCarDescription("");
    setCarImage("");
    setError({});
    setEditIndex(null);
  };

  // Error Message
  const addCarData = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const errorMsg: CarFormErrors = {};

    if (!carBrand) errorMsg.carBrand = "Please select any car brand";
    if (!carModel.trim()) errorMsg.carModel = "Car Model is required";
    if (!carYear || carYear < 1886 || carYear > new Date().getFullYear() + 1) {
      errorMsg.carYear = "Please enter a valid manufacturing year";
    }
    if (!carFuel) errorMsg.carFuel = "Car Fuel is required";
    if (carColor.length === 0) errorMsg.carColor = "Car Color is required";
    if (carPrice <= 0) errorMsg.carPrice = "Please enter a valid car price";
    if (!carCity.trim()) errorMsg.carCity = "City is required";
    if (!carState) errorMsg.carState = "Please select state";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(carEmail.trim())) {
      errorMsg.carEmail = "Please enter a valid email address";
    }
    if (!carDescription.trim()) {
      errorMsg.carDescription = "Car Description is required";
    }
    if (!/^https?:\/\/.+/i.test(carImage.trim())) {
      errorMsg.carImage =
        "Please enter a valid image URL starting with http:// or https://";
    }

    setError(errorMsg);

    if (Object.keys(errorMsg).length > 0) return;

    const carData: CarData = {
      carBrand,
      carModel: carModel.trim(),
      carYear,
      carFuel,
      carColor,
      carPrice,
      carCity: carCity.trim(),
      carState,
      carEmail: carEmail.trim(),
      carDescription: carDescription.trim(),
      carImage: carImage.trim(),
    };

    // Edit car
    if (editIndex !== null) {
      setAllCarData((previousData) =>
        previousData.map((car, index) => (index === editIndex ? carData : car)),
      );
      window.alert("Car Updated Successfully...");
    } else {
      setAllCarData((previousData) => [...previousData, carData]);
      window.alert("Form Submitted...");
    }

    resetForm();
  };

  // Delete car
  const deleteCarData = (index: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this car?",
    );

    if (!confirmDelete) return;

    setAllCarData((previousData) =>
      previousData.filter((_, currentIndex) => currentIndex !== index),
    );

    if (editIndex === index) {
      resetForm();
    } else if (editIndex !== null && editIndex > index) {
      setEditIndex(editIndex - 1);
    }
  };

  const editCarData = (index: number) => {
    const car = allCarData[index];
    if (!car) return;

    setCarBrand(car.carBrand);
    setCarModel(car.carModel);
    setCarYear(car.carYear);
    setCarFuel(car.carFuel);
    setCarColor([...car.carColor]);
    setCarPrice(car.carPrice);
    setCarCity(car.carCity);
    setCarState(car.carState);
    setCarEmail(car.carEmail);
    setCarDescription(car.carDescription);
    setCarImage(car.carImage);
    setError({});
    setEditIndex(index);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const errorClass = (field: keyof CarData) =>
    error[field]
      ? "border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-100"
      : "";

  const errorText = (field: keyof CarData) =>
    error[field] ? (
      <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600">
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-red-100 text-[10px]">
          !
        </span>
        {error[field]}
      </p>
    ) : null;

  return (
    <main className="min-h-screen bg-[#f3f6f3] px-4 py-7 text-[#24342d] sm:px-6 sm:py-9 lg:px-10 xl:px-14">
      <div className="mx-auto w-full max-w-362.5">
        {/* TOP HEADER */}
        <header className="relative mb-8 overflow-hidden rounded-3xl bg-[#153d35] shadow-[0_15px_40px_rgba(21,61,53,0.12)]">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-20 h-64 w-64 rounded-full border border-[#8dbba1]/15" />
          <div className="pointer-events-none absolute -bottom-28 right-[30%] h-64 w-64 rounded-full bg-[#27866b]/20 blur-[80px]" />

          <div className="relative grid grid-cols-1 gap-8 px-6 py-9 sm:px-9 lg:grid-cols-[1fr_auto] lg:items-center lg:px-11 lg:py-11">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-0.5 w-8 bg-[#9bc9a9]" />
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#b6d4bf]">
                  Automotive Management
                </p>
              </div>

              <h1 className="text-3xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-[46px]">
                Vehicle{" "}
                <span className="font-light text-[#9bc9a9]">Management</span>
              </h1>

              <p className="mt-4 max-w-xl text-[13px] leading-7 text-[#c4d5ca] sm:text-sm">
                Manage your automotive inventory with precision. Organize
                vehicle information, registrations and essential records in one
                refined workspace.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="rounded-lg border border-white/15 bg-white/6 px-3.5 py-2 text-[9px] font-bold tracking-[0.12em] text-[#d9e7dd]">
                  INVENTORY CONTROL
                </span>
                <span className="rounded-lg border border-[#9bc9a9]/25 bg-[#9bc9a9]/10 px-3.5 py-2 text-[9px] font-bold tracking-[0.12em] text-[#b9d9c3]">
                  PREMIUM DASHBOARD
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:min-w-87.5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-md">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#9bc9a9]/15 text-xl text-[#b6d9c0]">
                  ◈
                </div>
                <p className="text-[10px] font-semibold text-[#b8cec0]">
                  Total Registered Cars
                </p>
                <h2 className="mt-2 text-3xl font-bold text-white">
                  {String(allCarData.length).padStart(2, "0")}
                </h2>
                <p className="mt-2 text-[10px] text-[#9bc9a9]">
                  Vehicle records
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-md">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-xl text-emerald-300">
                  ✓
                </div>
                <p className="text-[10px] font-semibold text-[#b8cec0]">
                  System Status
                </p>
                <h2 className="mt-3 text-2xl font-bold text-white">Active</h2>
                <p className="mt-3 text-[10px] text-emerald-300">
                  ● Inventory system
                </p>
              </div>
            </div>
          </div>

          <div className="h-0.75 bg-linear-to-r from-transparent via-[#8dbba1] to-transparent" />
        </header>

        {/* REGISTRATION FORM */}
        <form
          onSubmit={addCarData}
          noValidate
          className="overflow-hidden rounded-[22px] border border-[#e3ebe4] bg-white shadow-[0_8px_35px_rgba(32,64,44,0.045)]"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#edf1ed] bg-white px-5 py-7 sm:flex-row sm:items-center sm:px-8 lg:px-10">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#27866b]" />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#27866b]">
                  Vehicle Registration
                </p>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#24342d]">
                {editIndex !== null
                  ? "Edit Vehicle Details"
                  : "Register New Vehicle"}
              </h2>
              <p className="mt-2 text-xs leading-5 text-[#89958d]">
                {editIndex !== null
                  ? "Update the information of your selected vehicle."
                  : "Enter the vehicle details to add it to your inventory."}
              </p>
            </div>

            <span className="w-fit rounded-lg border border-[#d8e8dd] bg-[#edf5ef] px-4 py-2.5 text-[10px] font-bold tracking-widest text-[#28745b]">
              {editIndex !== null ? "✎ EDIT MODE" : "✦ NEW ENTRY"}
            </span>
          </div>

          {/* SECTION 01: BASIC INFORMATION */}
          <section className={sectionClass}>
            <div className="mb-7 flex items-center gap-4">
              <div className={sectionNumber}>01</div>
              <div>
                <h3 className={sectionTitle}>Basic Information</h3>
                <p className={sectionDescription}>
                  Vehicle brand, model and manufacturing details.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-7 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label htmlFor="carBrand" className={labelClass}>
                  Car Brand <span className="text-red-500">*</span>
                </label>
                <select
                  id="carBrand"
                  name="carBrand"
                  value={carBrand}
                  className={`${inputClass} ${errorClass("carBrand")}`}
                  onChange={(event) => setCarBrand(event.target.value)}
                >
                  <option value="">Select Brand</option>
                  {carBrands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
                {errorText("carBrand")}
              </div>

              <div>
                <label htmlFor="carModel" className={labelClass}>
                  Car Model <span className="text-red-500">*</span>
                </label>
                <input
                  id="carModel"
                  type="text"
                  name="carModel"
                  value={carModel}
                  onChange={(event) => setCarModel(event.target.value)}
                  placeholder="Enter car model"
                  className={`${inputClass} ${errorClass("carModel")}`}
                />
                {errorText("carModel")}
              </div>

              <div>
                <label htmlFor="carYear" className={labelClass}>
                  Manufacturing Year <span className="text-red-500">*</span>
                </label>
                <input
                  id="carYear"
                  type="number"
                  name="carYear"
                  min="1886"
                  placeholder="e.g. 2025"
                  value={carYear || ""}
                  onChange={(event) => setCarYear(Number(event.target.value))}
                  className={`${inputClass} ${errorClass("carYear")}`}
                />
                {errorText("carYear")}
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label className={labelClass}>
                  Fuel Type <span className="text-red-500">*</span>
                </label>
                <div className="flex flex-wrap gap-3">
                  {carFuels.map((fuel) => (
                    <label
                      key={fuel}
                      className={`flex min-w-28.75 cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3.5 text-xs font-bold transition-all duration-200 ${
                        carFuel === fuel
                          ? "border-[#27866b] bg-[#e8f1eb] text-[#17634c] shadow-sm shadow-[#27866b]/10"
                          : "border-[#e2eae4] bg-[#f9fbf9] text-[#64736a] hover:border-[#91bba0] hover:bg-[#f1f7f2]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="carFuel"
                        value={fuel}
                        checked={carFuel === fuel}
                        onChange={(event) => setCarFuel(event.target.value)}
                        className="h-4 w-4 accent-[#27866b]"
                      />
                      {fuel}
                    </label>
                  ))}
                </div>
                {errorText("carFuel")}
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label className={labelClass}>
                  Available Car Colors <span className="text-red-500">*</span>
                </label>
                <div className="flex flex-wrap gap-3">
                  {carColors.map((color) => (
                    <label
                      key={color}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-bold transition-all duration-200 ${
                        carColor.includes(color)
                          ? "border-[#27866b] bg-[#e8f1eb] text-[#17634c] shadow-sm"
                          : "border-[#e2eae4] bg-[#f9fbf9] text-[#64736a] hover:border-[#91bba0] hover:bg-[#f1f7f2]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        name="carColor"
                        value={color}
                        checked={carColor.includes(color)}
                        onChange={(event) => {
                          setCarColor((previousColors) =>
                            event.target.checked
                              ? [...previousColors, color]
                              : previousColors.filter((item) => item !== color),
                          );
                        }}
                        className="h-4 w-4 accent-[#27866b]"
                      />
                      {color}
                    </label>
                  ))}
                </div>
                {errorText("carColor")}
              </div>
            </div>
          </section>

          {/* SECTION 02: PRICE */}
          <section className={sectionClass}>
            <div className="mb-7 flex items-center gap-4">
              <div className={sectionNumber}>02</div>
              <div>
                <h3 className={sectionTitle}>Price Information</h3>
                <p className={sectionDescription}>
                  Enter the vehicle ex-showroom price.
                </p>
              </div>
            </div>

            <div className="max-w-lg">
              <label htmlFor="carPrice" className={labelClass}>
                Ex-Showroom Price (₹) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base font-bold text-[#27866b]">
                  ₹
                </span>
                <input
                  id="carPrice"
                  type="number"
                  name="carPrice"
                  min="1"
                  value={carPrice || ""}
                  onChange={(event) => setCarPrice(Number(event.target.value))}
                  placeholder="Enter vehicle price"
                  className={`h-12.5 w-full rounded-xl border border-[#e1e9e3] bg-[#f8faf8] pl-11 pr-4 text-sm font-bold text-[#24342d] outline-none transition-all hover:border-[#9bb9a5] hover:bg-white focus:border-[#27866b] focus:bg-white focus:ring-4 focus:ring-[#27866b]/10 ${errorClass("carPrice")}`}
                />
              </div>
              {errorText("carPrice")}
            </div>
          </section>

          {/* SECTION 03: LOCATION */}
          <section className={sectionClass}>
            <div className="mb-7 flex items-center gap-4">
              <div className={sectionNumber}>03</div>
              <div>
                <h3 className={sectionTitle}>Location Information</h3>
                <p className={sectionDescription}>
                  Enter the registered city and state.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="carCity" className={labelClass}>
                  City <span className="text-red-500">*</span>
                </label>
                <input
                  id="carCity"
                  type="text"
                  name="carCity"
                  value={carCity}
                  onChange={(event) => setCarCity(event.target.value)}
                  placeholder="Enter city"
                  className={`${inputClass} ${errorClass("carCity")}`}
                />
                {errorText("carCity")}
              </div>

              <div>
                <label htmlFor="carState" className={labelClass}>
                  State / Union Territory{" "}
                  <span className="text-red-500">*</span>
                </label>
                <select
                  id="carState"
                  name="carState"
                  value={carState}
                  className={`${inputClass} ${errorClass("carState")}`}
                  onChange={(event) => setCarState(event.target.value)}
                >
                  <option value="">Select State</option>
                  <optgroup label="States">
                    {indianStates.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Union Territories">
                    {unionTerritories.map((territory) => (
                      <option key={territory} value={territory}>
                        {territory}
                      </option>
                    ))}
                  </optgroup>
                </select>
                {errorText("carState")}
              </div>
            </div>
          </section>

          {/* SECTION 04: CONTACT */}
          <section className={sectionClass}>
            <div className="mb-7 flex items-center gap-4">
              <div className={sectionNumber}>04</div>
              <div>
                <h3 className={sectionTitle}>Contact Information</h3>
                <p className={sectionDescription}>
                  Contact details associated with the vehicle.
                </p>
              </div>
            </div>

            <div className="max-w-xl">
              <label htmlFor="carEmail" className={labelClass}>
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="carEmail"
                type="email"
                name="carEmail"
                value={carEmail}
                onChange={(event) => setCarEmail(event.target.value)}
                placeholder="example@gmail.com"
                className={`${inputClass} ${errorClass("carEmail")}`}
              />
              {errorText("carEmail")}
            </div>
          </section>

          {/* SECTION 05: ADDITIONAL DETAILS */}
          <section className={sectionClass}>
            <div className="mb-7 flex items-center gap-4">
              <div className={sectionNumber}>05</div>
              <div>
                <h3 className={sectionTitle}>Additional Details</h3>
                <p className={sectionDescription}>
                  Add a detailed description and vehicle image.
                </p>
              </div>
            </div>

            <div className="space-y-7">
              <div>
                <label htmlFor="carDescription" className={labelClass}>
                  Car Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="carDescription"
                  name="carDescription"
                  rows={5}
                  value={carDescription}
                  onChange={(event) => setCarDescription(event.target.value)}
                  placeholder="Enter detailed information about the vehicle..."
                  className={`w-full resize-y rounded-xl border border-[#e1e9e3] bg-[#f8faf8] px-4 py-4 text-sm leading-7 text-[#24342d] outline-none transition-all placeholder:text-[#9ba89e] hover:border-[#9bb9a5] hover:bg-white focus:border-[#27866b] focus:bg-white focus:ring-4 focus:ring-[#27866b]/10 ${errorClass("carDescription")}`}
                />
                {errorText("carDescription")}
              </div>

              <div>
                <label htmlFor="carImage" className={labelClass}>
                  Car Image URL <span className="text-red-500">*</span>
                </label>
                <input
                  id="carImage"
                  type="url"
                  name="carImage"
                  value={carImage}
                  onChange={(event) => setCarImage(event.target.value)}
                  placeholder="https://example.com/car-image.jpg"
                  className={`${inputClass} ${errorClass("carImage")}`}
                />
                {errorText("carImage")}

                {carImage.trim() && (
                  <div className="mt-5 overflow-hidden rounded-2xl border border-[#e1e9e3] bg-[#f8faf8] p-3 sm:max-w-122.5">
                    <div className="flex items-center justify-between px-2 py-3">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#52635a]">
                          Vehicle Image Preview
                        </p>
                        <p className="mt-1 text-[11px] text-[#93a096]">
                          Preview of your vehicle image
                        </p>
                      </div>
                      <span className="rounded-lg border border-[#d8e8dd] bg-[#e8f1eb] px-3 py-2 text-[9px] font-bold tracking-wider text-[#28745b]">
                        LIVE PREVIEW
                      </span>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={carImage}
                      alt="Car preview"
                      className="h-56 w-full rounded-xl border border-[#e1e9e3] bg-white object-cover"
                      onError={(event) => {
                        event.currentTarget.style.visibility = "hidden";
                      }}
                      onLoad={(event) => {
                        event.currentTarget.style.visibility = "visible";
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* FORM ACTIONS */}
          <div className="flex flex-col-reverse gap-3 border-t border-[#edf1ed] bg-[#f8faf8] px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
            <p className="hidden text-xs font-medium text-[#8b988f] sm:block">
              <span className="text-red-500">*</span> Required fields
            </p>

            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <button
                type="button"
                onClick={resetForm}
                className="h-12.25 rounded-xl border border-[#dfe7e0] bg-white px-7 text-xs font-bold text-[#5c6b61] transition-all duration-200 hover:border-[#aabdaf] hover:bg-[#edf3ee] active:scale-[0.98]"
              >
                {editIndex !== null ? "Cancel Editing" : "Reset Form"}
              </button>

              <button
                type="submit"
                className="group flex h-12.25 items-center justify-center gap-3 rounded-xl bg-[#153d35] px-8 text-xs font-bold tracking-wide text-white shadow-lg shadow-[#153d35]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#21634f] hover:shadow-xl active:translate-y-0 active:scale-[0.98]"
              >
                <span>
                  {editIndex !== null ? "Update Vehicle" : "Register Vehicle"}
                </span>
                <span className="text-base text-[#a9d0b3] transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </div>
        </form>

        {/* VEHICLE INVENTORY */}
        <section className="mt-9 overflow-hidden rounded-[22px] border border-[#e3ebe4] bg-white shadow-[0_8px_35px_rgba(32,64,44,0.045)]">
          <div className="flex flex-col justify-between gap-5 border-b border-[#edf1ed] px-5 py-7 sm:px-8 lg:flex-row lg:items-center lg:px-10">
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#27866b]" />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#27866b]">
                  Inventory Overview
                </p>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#24342d]">
                Vehicle Inventory
              </h2>
              <p className="mt-2 text-xs leading-5 text-[#89958d]">
                Complete overview of your registered vehicles and records.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex min-w-37.5 items-center gap-3 rounded-xl border border-[#e2eae4] bg-[#f8faf8] px-4 py-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f1eb] text-lg text-[#28745b]">
                  ◈
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-[#89958d]">
                    Total Vehicles
                  </p>
                  <p className="mt-0.5 text-xl font-bold text-[#24342d]">
                    {String(allCarData.length).padStart(2, "0")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-[#d7e8db] bg-[#edf5ef] px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-[#32966b]" />
                <span className="text-[10px] font-bold text-[#28745b]">
                  Active Inventory
                </span>
              </div>
            </div>
          </div>

          {allCarData.length > 0 ? (
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-350 border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#e6ede7] bg-[#f7f9f7]">
                    {[
                      "No.",
                      "Vehicle",
                      "Brand",
                      "Model",
                      "Year",
                      "Fuel Type",
                      "Available Colors",
                      "Price",
                      "City",
                      "State",
                      "Email",
                      "Description",
                      "Actions",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="whitespace-nowrap px-3 py-5 text-center text-[9px] font-extrabold uppercase tracking-widest text-[#718077]"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#edf1ed]">
                  {allCarData.map((car, index) => (
                    <tr
                      key={`${car.carBrand}-${car.carModel}-${index}`}
                      className="group transition-colors duration-200 hover:bg-[#f5f9f5]"
                    >
                      <td className="px-4 py-5 text-center">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf3ee] text-[10px] font-extrabold text-[#52715d] transition-colors group-hover:bg-[#dcebe0] group-hover:text-[#17634c]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </td>

                      <td className="px-3 py-4">
                        <div className="flex justify-center">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={car.carImage}
                            alt={`${car.carBrand} ${car.carModel}`}
                            className="h-14 w-24 rounded-xl border border-[#e2eae4] bg-[#f5f8f5] object-cover shadow-sm transition-transform duration-200 group-hover:scale-105"
                          />
                        </div>
                      </td>

                      <td className="px-3 py-5 text-center">
                        <span className="text-xs font-bold text-[#283a30]">
                          {car.carBrand}
                        </span>
                      </td>
                      <td className="px-3 py-5 text-center">
                        <span className="text-xs font-semibold text-[#607067]">
                          {car.carModel}
                        </span>
                      </td>
                      <td className="px-3 py-5 text-center">
                        <span className="rounded-lg bg-[#f0f4f0] px-2.5 py-1.5 text-[10px] font-bold text-[#52635a]">
                          {car.carYear}
                        </span>
                      </td>
                      <td className="px-3 py-5 text-center">
                        <span
                          className={`inline-flex whitespace-nowrap rounded-lg border px-3 py-2 text-[9px] font-bold ${
                            fuelStyles[car.carFuel] ||
                            "border-slate-200 bg-slate-100 text-slate-600"
                          }`}
                        >
                          {car.carFuel}
                        </span>
                      </td>
                      <td className="px-3 py-5">
                        <div className="flex max-w-37.5 flex-wrap justify-center gap-1.5">
                          {car.carColor.map((color) => (
                            <span
                              key={color}
                              className={`rounded-md border px-2 py-1 text-[9px] font-bold ${
                                colorStyles[color] ||
                                "border-slate-200 bg-slate-100 text-slate-600"
                              }`}
                            >
                              {color}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-3 py-5 text-center">
                        <span className="whitespace-nowrap text-xs font-extrabold text-[#17634c]">
                          ₹{car.carPrice.toLocaleString("en-IN")}
                        </span>
                      </td>
                      <td className="px-3 py-5 text-center">
                        <span className="text-xs font-medium text-[#607067]">
                          {car.carCity}
                        </span>
                      </td>
                      <td className="px-3 py-5 text-center">
                        <span className="text-xs font-medium text-[#607067]">
                          {car.carState}
                        </span>
                      </td>
                      <td className="max-w-40 break-all px-3 py-5 text-center">
                        <span className="text-[10px] font-semibold text-[#28745b]">
                          {car.carEmail}
                        </span>
                      </td>
                      <td className="max-w-45 px-3 py-5">
                        <p className="line-clamp-3 text-[11px] leading-5 text-[#849087]">
                          {car.carDescription}
                        </p>
                      </td>
                      <td className="px-3 py-5">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => editCarData(index)}
                            className="rounded-lg border border-[#cfe1d4] bg-[#edf5ef] px-3.5 py-2 text-[10px] font-bold text-[#28745b] transition-all duration-200 hover:border-[#27866b] hover:bg-[#27866b] hover:text-white active:scale-95"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteCarData(index)}
                            className="rounded-lg border border-red-100 bg-red-50 px-3.5 py-2 text-[10px] font-bold text-red-600 transition-all duration-200 hover:border-red-600 hover:bg-red-600 hover:text-white active:scale-95"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-[#dce9df] bg-[#edf5ef]">
                <div className="flex h-11 w-14 items-center justify-center rounded-xl border border-[#8dbba0] bg-white text-2xl text-[#27866b]">
                  ◈
                </div>
              </div>
              <h3 className="text-lg font-bold tracking-tight text-[#283a30]">
                No Vehicles Registered Yet
              </h3>
              <p className="mt-2 max-w-sm text-xs leading-6 text-[#89958d] sm:text-sm">
                Your inventory is currently empty. Complete the registration
                form above to add your first vehicle.
              </p>
              <span className="mt-5 rounded-full border border-[#d8e8dd] bg-[#edf5ef] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.12em] text-[#28745b]">
                Awaiting First Registration
              </span>
            </div>
          )}

          <div className="flex flex-col justify-between gap-2 border-t border-[#edf1ed] bg-[#f8faf8] px-5 py-4 sm:flex-row sm:items-center sm:px-8">
            <p className="text-[10px] font-semibold text-[#89958d]">
              Total{" "}
              <span className="font-extrabold text-[#283a30]">
                {allCarData.length}
              </span>{" "}
              vehicle records
            </p>
            <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-[#9aa69e]">
              Vehicle Management System
            </p>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="flex flex-col items-center justify-between gap-2 px-2 py-7 text-center sm:flex-row sm:text-left">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-[#8a998e]">
            VEHICLE MANAGEMENT
          </p>
          <p className="text-[10px] font-medium text-[#9aa69e]">
            Designed for smarter automotive management.
          </p>
        </footer>
      </div>
    </main>
  );
}
