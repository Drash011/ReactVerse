"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [carBrand, setCarBrand] = useState<string>("");
  const [carModel, setCarModel] = useState<string>("");
  const [carYear, setCarYear] = useState<number>(0);
  const [carFuel, setCarFuel] = useState<string>("");
  const [carColor, setCarColor] = useState<string[]>([]);
  const [carPrice, setCarPrice] = useState<number>(0);
  const [carCity, setCarCity] = useState<string>("");
  const [carState, setCarState] = useState<string>("");
  const [carEmail, setCarEmail] = useState<string>("");
  const [carDescription, setCarDescription] = useState<string>("");
  const [carImage, setCarImage] = useState<string>("");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [error, setError] = useState<any>({});

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [allCarData, setAllCarData] = useState<any[]>([]);

  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [isDataLoaded, setIsDataLoaded] = useState<boolean>(false);

  // LOAD DATA FROM LOCAL STORAGE

  useEffect(() => {
    try {
      const savedCarData = localStorage.getItem("allCarData");

      if (savedCarData) {
        const parsedCarData = JSON.parse(savedCarData);

        if (Array.isArray(parsedCarData)) {
          setAllCarData(parsedCarData);
        }
      }
    } catch (error) {
      console.error("Unable to load vehicle records:", error);
    } finally {
      setIsDataLoaded(true);
    }
  }, []);

  // SAVE DATA TO LOCAL STORAGE

  useEffect(() => {
    if (isDataLoaded) {
      localStorage.setItem("allCarData", JSON.stringify(allCarData));
    }
  }, [allCarData, isDataLoaded]);

  // RESET FORM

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

  // ADD AND UPDATE CAR DATA

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const addCarData = (e: any) => {
    e.preventDefault();

    // eslint-disable-next-line prefer-const
    let errorMsg: any = {};

    if (!carBrand) errorMsg.carBrand = "Please select any car brand";
    if (!carModel) errorMsg.carModel = "Car Model is required";
    if (carYear === 0) errorMsg.carYear = "Car Year is required";
    if (!carFuel) errorMsg.carFuel = "Car Fuel is required";
    if (carColor.length === 0) errorMsg.carColor = "Car Color is required";
    if (carPrice === 0) errorMsg.carPrice = "Car Price is required";
    if (!carCity) errorMsg.carCity = "City is required";
    if (!carState) errorMsg.carState = "Please select state";
    if (!carEmail) errorMsg.carEmail = "Email is required";
    if (!carDescription)
      errorMsg.carDescription = "Car Description is required";
    if (!carImage) errorMsg.carImage = "Car Image is required";

    setError(errorMsg);

    if (Object.keys(errorMsg).length !== 0) return;

    const carData = {
      carBrand,
      carModel,
      carYear,
      carFuel,
      carColor,
      carPrice,
      carCity,
      carState,
      carEmail,
      carDescription,
      carImage,
    };

    if (editIndex !== null) {
      const cardata = allCarData.map((car, i) =>
        i === editIndex ? carData : car,
      );

      setAllCarData(cardata);
      alert("Car Updated Successfully...");
    } else {
      setAllCarData((state) => [...state, carData]);
      alert("Form Submitted...");
    }

    resetForm();
  };

  // DELETE CAR DATA

  const deleteCarData = (index: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this car?",
    );

    if (!confirmDelete) return;

    const cardata = allCarData.filter((_, i) => i !== index);

    setAllCarData(cardata);

    if (editIndex === index) {
      resetForm();
    } else if (editIndex !== null && editIndex > index) {
      setEditIndex(editIndex - 1);
    }
  };

  // EDIT CAR DATA

  const editCarData = (index: number) => {
    const car = allCarData[index];

    setCarBrand(car.carBrand);
    setCarModel(car.carModel);
    setCarYear(car.carYear);
    setCarFuel(car.carFuel);
    setCarColor(car.carColor);
    setCarPrice(car.carPrice);
    setCarCity(car.carCity);
    setCarState(car.carState);
    setCarEmail(car.carEmail);
    setCarDescription(car.carDescription);
    setCarImage(car.carImage);

    setError({});
    setEditIndex(index);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // INPUT DESIGN

  const inputClass =
    "w-full h-[50px] rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-800 outline-none transition-all duration-200 placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10";

  const labelClass =
    "mb-2.5 block text-[13px] font-bold tracking-wide text-slate-700";

  const errorClass = (field: string) =>
    error[field]
      ? "border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-100"
      : "";

  const errorText = (field: string) =>
    error[field] ? (
      <p className="mt-2 text-xs font-medium text-red-600">
        {error[field]}
      </p>
    ) : null;

  const sectionTitle = "text-lg font-bold tracking-tight text-slate-900";

  const sectionDescription = "mt-1 text-sm leading-6 text-slate-500";

  const sectionNumber =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-700";

  return (
    <main className="min-h-screen bg-[#f5f7fb] px-4 py-8 text-slate-900 sm:px-6 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-[1600px]">

        {/* PAGE HEADER */}

        <div className="mb-9 flex flex-col justify-between gap-5 border-b border-slate-200 pb-7 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-blue-700">
              Automotive Management System
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Vehicle Management
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage vehicle information, registrations and inventory.
            </p>
          </div>

          <div className="flex w-fit min-w-48 items-center gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
            <div className="h-10 w-1 rounded-full bg-blue-600" />

            <div>
              <p className="text-xs font-semibold text-slate-500">
                Total Registered Cars
              </p>

              <p className="mt-0.5 text-2xl font-extrabold text-slate-900">
                {allCarData.length}
              </p>
            </div>
          </div>
        </div>

        {/* FORM */}

        <form
          onSubmit={addCarData}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          {/* FORM HEADER */}

          <div className="border-b border-slate-700 bg-[#17253d] px-6 py-7 sm:px-9">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-300">
                  Vehicle Registration
                </p>

                <h2 className="mt-2 text-2xl font-bold text-white">
                  {editIndex !== null ? "Edit Car Details" : "Add New Car"}
                </h2>

                <p className="mt-1 text-sm text-slate-300">
                  {editIndex !== null
                    ? "Update the selected vehicle information."
                    : "Fill in the details to register a vehicle in the system."}
                </p>
              </div>

              <span className="w-fit rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-slate-200">
                {editIndex !== null ? "EDIT MODE" : "NEW ENTRY"}
              </span>
            </div>
          </div>

          {/* BASIC INFORMATION */}

          <section className="border-b border-slate-100 px-6 py-8 sm:px-9">
            <div className="mb-7 flex items-center gap-3">
              <div className={sectionNumber}>01</div>

              <div>
                <h3 className={sectionTitle}>Basic Information</h3>
                <p className={sectionDescription}>
                  Vehicle brand, model and manufacturing information.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-7 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className={labelClass}>
                  Car Brand <span className="text-red-500">*</span>
                </label>

                <select
                  name="carBrand"
                  value={carBrand}
                  className={`${inputClass} ${errorClass("carBrand")}`}
                  onChange={(e) => setCarBrand(e.target.value)}
                >
                  <option value="" disabled>
                    Select Brand
                  </option>
                  <option>Tata Motors</option>
                  <option>Mahindra</option>
                  <option>Maruti Suzuki</option>
                  <option>Hyundai</option>
                  <option>Kia</option>
                  <option>MG</option>
                  <option>Jeep</option>
                  <option>BMW</option>
                  <option>Mercedes-Benz</option>
                  <option>Volvo</option>
                  <option>Toyota</option>
                  <option>Honda</option>
                  <option>Audi</option>
                </select>

                {errorText("carBrand")}
              </div>

              <div>
                <label className={labelClass}>
                  Car Model <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="carModel"
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  placeholder="Enter car model"
                  className={`${inputClass} ${errorClass("carModel")}`}
                />

                {errorText("carModel")}
              </div>

              <div>
                <label className={labelClass}>
                  Manufacturing Year <span className="text-red-500">*</span>
                </label>

                <input
                  type="number"
                  name="carYear"
                  placeholder="e.g. 2025"
                  value={carYear || ""}
                  onChange={(e) => setCarYear(Number(e.target.value))}
                  className={`${inputClass} ${errorClass("carYear")}`}
                />

                {errorText("carYear")}
              </div>

              {/* FUEL */}

              <div className="sm:col-span-2 lg:col-span-3">
                <label className={labelClass}>
                  Fuel Type <span className="text-red-500">*</span>
                </label>

                <div className="flex flex-wrap gap-3">
                  {["Petrol", "Diesel", "CNG", "Electric (EV)", "Hybrid"].map(
                    (fuel) => (
                      <label
                        key={fuel}
                        className={`flex min-w-27.5 cursor-pointer items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold transition-all ${
                          carFuel === fuel
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"
                        }`}
                      >
                        <input
                          type="radio"
                          name="carFuel"
                          value={fuel}
                          checked={carFuel === fuel}
                          onChange={(e) => setCarFuel(e.target.value)}
                          className="h-4 w-4 accent-blue-600"
                        />

                        {fuel}
                      </label>
                    ),
                  )}
                </div>

                {errorText("carFuel")}
              </div>

              {/* COLOR */}

              <div className="sm:col-span-2 lg:col-span-3">
                <label className={labelClass}>
                  Available Car Colors <span className="text-red-500">*</span>
                </label>

                <div className="flex flex-wrap gap-3">
                  {[
                    "Black",
                    "White",
                    "Navy Blue",
                    "Yellow",
                    "Red",
                    "Gray",
                    "Custom",
                  ].map((color) => (
                    <label
                      key={color}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-4 py-3 text-sm font-semibold transition-all ${
                        carColor.includes(color)
                          ? "border-blue-600 bg-blue-50 text-blue-700"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"
                      }`}
                    >
                      <input
                        type="checkbox"
                        name="carColor"
                        value={color}
                        checked={carColor.includes(color)}
                        onChange={(e) => {
                          const checked = e.target.checked;

                          setCarColor((state) =>
                            checked
                              ? [...state, color]
                              : state.filter((c) => c !== color),
                          );
                        }}
                        className="h-4 w-4 accent-blue-600"
                      />

                      {color}
                    </label>
                  ))}
                </div>

                {errorText("carColor")}
              </div>
            </div>
          </section>

          {/* PRICE */}

          <section className="border-b border-slate-100 px-6 py-8 sm:px-9">
            <div className="mb-7 flex items-center gap-3">
              <div className={sectionNumber}>02</div>

              <div>
                <h3 className={sectionTitle}>Price Information</h3>
                <p className={sectionDescription}>
                  Enter the ex-showroom price.
                </p>
              </div>
            </div>

            <div className="max-w-md">
              <label className={labelClass}>
                Ex-Showroom Price (₹) <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-500">
                  ₹
                </span>

                <input
                  type="number"
                  name="carPrice"
                  value={carPrice || ""}
                  onChange={(e) => setCarPrice(Number(e.target.value))}
                  placeholder="Enter car price"
                  className={`w-full h-12.5 rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-sm font-semibold outline-none transition hover:border-slate-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 ${errorClass("carPrice")}`}
                />
              </div>

              {errorText("carPrice")}
            </div>
          </section>

          {/* LOCATION */}

          <section className="border-b border-slate-100 px-6 py-8 sm:px-9">
            <div className="mb-7 flex items-center gap-3">
              <div className={sectionNumber}>03</div>

              <div>
                <h3 className={sectionTitle}>Location Information</h3>
                <p className={sectionDescription}>Enter the city and state.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-7 gap-y-6 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  City <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="carCity"
                  value={carCity}
                  onChange={(e) => setCarCity(e.target.value)}
                  placeholder="Enter city"
                  className={`${inputClass} ${errorClass("carCity")}`}
                />

                {errorText("carCity")}
              </div>

              <div>
                <label className={labelClass}>
                  State / Union Territory{" "}
                  <span className="text-red-500">*</span>
                </label>

                <select
                  name="carState"
                  value={carState}
                  className={`${inputClass} ${errorClass("carState")}`}
                  onChange={(e) => setCarState(e.target.value)}
                >
                  <option value="" disabled>
                    Select State
                  </option>

                  <optgroup label="States">
                    {[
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
                    ].map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </optgroup>

                  <optgroup label="Union Territories">
                    {[
                      "Andaman and Nicobar Islands",
                      "Chandigarh",
                      "Dadra and Nagar Haveli and Daman and Diu",
                      "Delhi",
                      "Jammu and Kashmir",
                      "Ladakh",
                      "Lakshadweep",
                      "Puducherry",
                    ].map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </optgroup>
                </select>

                {errorText("carState")}
              </div>
            </div>
          </section>

          {/* CONTACT */}

          <section className="border-b border-slate-100 px-6 py-8 sm:px-9">
            <div className="mb-7 flex items-center gap-3">
              <div className={sectionNumber}>04</div>

              <div>
                <h3 className={sectionTitle}>Contact Information</h3>
                <p className={sectionDescription}>
                  Contact details associated with the vehicle.
                </p>
              </div>
            </div>

            <div className="max-w-xl">
              <label className={labelClass}>
                Email Address <span className="text-red-500">*</span>
              </label>

              <input
                type="email"
                name="carEmail"
                value={carEmail}
                onChange={(e) => setCarEmail(e.target.value)}
                placeholder="example@gmail.com"
                className={`${inputClass} ${errorClass("carEmail")}`}
              />

              {errorText("carEmail")}
            </div>
          </section>

          {/* ADDITIONAL DETAILS */}

          <section className="px-6 py-8 sm:px-9">
            <div className="mb-7 flex items-center gap-3">
              <div className={sectionNumber}>05</div>

              <div>
                <h3 className={sectionTitle}>Additional Details</h3>
                <p className={sectionDescription}>
                  Add a description and vehicle image.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className={labelClass}>
                  Car Description <span className="text-red-500">*</span>
                </label>

                <textarea
                  name="carDescription"
                  rows={5}
                  value={carDescription}
                  onChange={(e) => setCarDescription(e.target.value)}
                  placeholder="Enter detailed information about the vehicle..."
                  className={`w-full resize-y rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 ${errorClass("carDescription")}`}
                />

                {errorText("carDescription")}
              </div>

              <div>
                <label className={labelClass}>
                  Car Image URL <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  name="carImage"
                  value={carImage}
                  onChange={(e) => setCarImage(e.target.value)}
                  placeholder="https://example.com/car-image.jpg"
                  className={`${inputClass} ${errorClass("carImage")}`}
                />

                {errorText("carImage")}

                {carImage && (
                  <div className="mt-5 w-fit max-w-full rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                      Vehicle Image Preview
                    </p>

                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={carImage}
                      alt="Car Preview"
                      className="h-52 w-full rounded-lg object-cover sm:w-96"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      onLoad={(e) => {
                        e.currentTarget.style.display = "block";
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* ACTION BUTTONS */}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-6 py-6 sm:flex-row sm:items-center sm:justify-end sm:px-9">
            <button
              type="button"
              onClick={resetForm}
              className="h-12 rounded-lg border border-slate-300 bg-white px-7 text-sm font-bold text-slate-700 transition hover:border-slate-400 hover:bg-slate-100 active:scale-[0.98]"
            >
              {editIndex !== null ? "Cancel Editing" : "Reset Form"}
            </button>

            <button
              type="submit"
              className="h-12 rounded-lg bg-blue-700 px-9 text-sm font-bold text-white shadow-md shadow-blue-700/15 transition hover:bg-blue-800 hover:shadow-lg active:scale-[0.98]"
            >
              {editIndex !== null ? "Update Car Data" : "Add Car Data"}
            </button>
          </div>
        </form>

        {/* CAR INVENTORY TABLE */}

        <section className="mt-10 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* TABLE HEADER */}

          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-700">
                Vehicle Records
              </p>

              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
                Car Inventory
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Complete overview of all registered vehicles.
              </p>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-5 py-3">
              <div className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-sm font-semibold text-slate-600">
                Total Records:
              </span>

              <span className="text-lg font-extrabold text-slate-900">
                {allCarData.length}
              </span>
            </div>
          </div>

          {/* TABLE */}

          {allCarData.length > 0 ? (
            <div className="w-full">
              <table className="w-full table-fixed border-collapse text-left">
                <colgroup>
                  <col className="w-[3%]" />
                  <col className="w-[8%]" />
                  <col className="w-[7%]" />
                  <col className="w-[6%]" />
                  <col className="w-[4%]" />
                  <col className="w-[6%]" />
                  <col className="w-[7%]" />
                  <col className="w-[8%]" />
                  <col className="w-[5%]" />
                  <col className="w-[6%]" />
                  <col className="w-[10%]" />
                  <col className="w-[12%]" />
                  <col className="w-[18%]" />
                </colgroup>

                {/* TABLE HEADING */}

                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100">
                    {[
                      "No.",
                      "Image",
                      "Brand",
                      "Model",
                      "Year",
                      "Fuel",
                      "Color",
                      "Price",
                      "City",
                      "State",
                      "Email",
                      "Description",
                      "Actions",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="px-1.5 py-5 text-center text-[10px] font-extrabold uppercase tracking-wide text-slate-600 sm:px-2 sm:text-[11px]"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                {/* TABLE BODY */}

                <tbody className="divide-y divide-slate-100">
                  {allCarData.map((car, index) => (
                    <tr
                      key={index}
                      className="transition-colors duration-200 hover:bg-blue-50/60"
                    >
                      {/* NUMBER */}

                      <td className="wrap-break-words px-1 py-5 text-center text-xs font-bold text-slate-500">
                        {String(index + 1).padStart(2, "0")}
                      </td>

                      {/* IMAGE */}

                      <td className="px-1.5 py-4">
                        <div className="flex justify-center">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={car.carImage}
                            alt={`${car.carBrand} ${car.carModel}`}
                            className="h-12 w-full max-w-21.25 rounded-lg border border-slate-200 bg-slate-100 object-cover"
                          />
                        </div>
                      </td>

                      {/* BRAND */}

                      <td className="wrap-break-words px-1.5 py-5 text-center text-xs font-bold text-slate-800">
                        {car.carBrand}
                      </td>

                      {/* MODEL */}

                      <td className="wrap-break-words px-1.5 py-5 text-center text-xs font-semibold text-slate-700">
                        {car.carModel}
                      </td>

                      {/* YEAR */}

                      <td className="wrap-break-words px-1 py-5 text-center text-xs text-slate-600">
                        {car.carYear}
                      </td>

                      {/* FUEL */}

                      <td className="px-1 py-5 text-center">
                        <span className="inline-block max-w-full wrap-break-words rounded-md border border-blue-100 bg-blue-50 px-1.5 py-1.5 text-[10px] font-bold text-blue-700">
                          {car.carFuel}
                        </span>
                      </td>

                      {/* COLOR */}

                      <td className="px-1 py-5">
                        <div className="flex flex-wrap justify-center gap-1">
                          {car.carColor.map((color: string) => (
                            <span
                              key={color}
                              className="wrap-break-words rounded-md bg-slate-100 px-1.5 py-1 text-[10px] font-semibold text-slate-600"
                            >
                              {color}
                            </span>
                          ))}
                        </div>
                      </td>

                      {/* PRICE */}

                      <td className="wrap-break-words px-1 py-5 text-center text-xs font-extrabold text-slate-900">
                        ₹{car.carPrice.toLocaleString("en-IN")}
                      </td>

                      {/* CITY */}

                      <td className="wrap-break-words px-1 py-5 text-center text-xs text-slate-600">
                        {car.carCity}
                      </td>

                      {/* STATE */}

                      <td className="wrap-break-words px-1 py-5 text-center text-xs text-slate-600">
                        {car.carState}
                      </td>

                      {/* EMAIL */}

                      <td className="break-all px-1 py-5 text-center text-[10px] font-medium text-blue-700 sm:text-xs">
                        {car.carEmail}
                      </td>

                      {/* DESCRIPTION */}

                      <td className="wrap-break-words px-2 py-5 text-xs leading-5 text-slate-500">
                        <p className="line-clamp-3">{car.carDescription}</p>
                      </td>

                      {/* ACTIONS */}

                      <td className="px-1 py-5">
                        <div className="flex flex-wrap items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => editCarData(index)}
                            className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-2 text-[10px] font-bold text-blue-700 transition-all hover:border-blue-700 hover:bg-blue-700 hover:text-white sm:px-3 sm:text-xs"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => deleteCarData(index)}
                            className="rounded-md border border-red-200 bg-red-50 px-2.5 py-2 text-[10px] font-bold text-red-600 transition-all hover:border-red-600 hover:bg-red-600 hover:text-white sm:px-3 sm:text-xs"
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
            /* EMPTY STATE */

            <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50">
                <div className="h-7 w-9 rounded-md border-2 border-slate-400" />
              </div>

              <h3 className="text-lg font-bold text-slate-800">
                No Vehicle Records Found
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                There are currently no registered vehicles. Complete the
                registration form above to add your first vehicle.
              </p>
            </div>
          )}

          {/* TABLE FOOTER */}

          <div className="flex flex-col justify-between gap-2 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:items-center sm:px-8">
            <p className="text-xs font-medium text-slate-500">
              Total {allCarData.length} vehicle records
            </p>

            <p className="text-xs font-medium text-slate-400">
              Vehicle Management System
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}