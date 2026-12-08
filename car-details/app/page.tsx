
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

  // PREMIUM DESIGN CLASSES

  const inputClass =
    "h-[50px] w-full rounded-xl border border-[#e1e9e3] bg-[#f8faf8] px-4 text-sm font-medium text-[#24342d] outline-none transition-all duration-200 placeholder:font-normal placeholder:text-[#9ba89e] hover:border-[#9bb9a5] hover:bg-white focus:border-[#27866b] focus:bg-white focus:ring-4 focus:ring-[#27866b]/10";

  const labelClass =
    "mb-2.5 block text-[11px] font-bold uppercase tracking-[0.11em] text-[#52635a]";

  const errorClass = (field: string) =>
    error[field]
      ? "border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-100"
      : "";

  const errorText = (field: string) =>
    error[field] ? (
      <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600">
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-red-100 text-[10px]">
          !
        </span>
        {error[field]}
      </p>
    ) : null;

  const sectionTitle =
    "text-[17px] font-bold tracking-tight text-[#24342d]";

  const sectionDescription =
    "mt-1 text-[12px] leading-5 text-[#85938a]";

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

  return (
    <main className="min-h-screen bg-[#f3f6f3] px-4 py-7 text-[#24342d] sm:px-6 sm:py-9 lg:px-10 xl:px-14">

      <div className="mx-auto w-full max-w-[1450px]">

        {/* TOP HEADER */}

        <header className="relative mb-8 overflow-hidden rounded-[24px] bg-[#153d35] shadow-[0_15px_40px_rgba(21,61,53,0.12)]">

          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -right-8 -top-20 h-64 w-64 rounded-full border border-[#8dbba1]/15" />

          <div className="pointer-events-none absolute -bottom-28 right-[30%] h-64 w-64 rounded-full bg-[#27866b]/20 blur-[80px]" />

          <div className="relative grid grid-cols-1 gap-8 px-6 py-9 sm:px-9 lg:grid-cols-[1fr_auto] lg:items-center lg:px-11 lg:py-11">

            <div>

              <div className="mb-5 flex items-center gap-3">

                <span className="h-[2px] w-8 bg-[#9bc9a9]" />

                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#b6d4bf]">
                  Automotive Management
                </p>

              </div>

              <h1 className="text-3xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-[46px]">
                Vehicle <span className="font-light text-[#9bc9a9]">Management</span>
              </h1>

              <p className="mt-4 max-w-xl text-[13px] leading-7 text-[#c4d5ca] sm:text-sm">
                Manage your automotive inventory with precision. Organize
                vehicle information, registrations and essential records
                in one refined workspace.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">

                <span className="rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2 text-[9px] font-bold tracking-[0.12em] text-[#d9e7dd]">
                  INVENTORY CONTROL
                </span>

                <span className="rounded-lg border border-[#9bc9a9]/25 bg-[#9bc9a9]/10 px-3.5 py-2 text-[9px] font-bold tracking-[0.12em] text-[#b9d9c3]">
                  PREMIUM DASHBOARD
                </span>

              </div>

            </div>

            {/* HEADER STATISTICS */}

            <div className="grid grid-cols-2 gap-3 lg:min-w-[350px]">

              <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-md">

                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#9bc9a9]/15 text-xl text-[#b6d9c0]">
                  ◈
                </div>

                <p className="text-[10px] font-semibold text-[#b8cec0]">
                  Total Registered Cars
                </p>

                <h2 className="mt-2 text-3xl font-bold text-white">
                  {allCarData.length.toString().padStart(2, "0")}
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

                <h2 className="mt-3 text-2xl font-bold text-white">
                  Active
                </h2>

                <p className="mt-3 text-[10px] text-emerald-300">
                  ● Inventory system
                </p>

              </div>

            </div>

          </div>

          <div className="h-[3px] bg-gradient-to-r from-transparent via-[#8dbba1] to-transparent" />

        </header>

        {/* REGISTRATION FORM */}

        <form
          onSubmit={addCarData}
          className="overflow-hidden rounded-[22px] border border-[#e3ebe4] bg-white shadow-[0_8px_35px_rgba(32,64,44,0.045)]"
        >

          {/* FORM TITLE */}

          <div className="flex flex-col justify-between gap-4 border-b border-[#edf1ed] bg-white px-5 py-7 sm:flex-row sm:items-center sm:px-8 lg:px-10">

            <div>

              <div className="mb-2 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#27866b]" />

                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#27866b]">
                  Vehicle Registration
                </p>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-[#24342d]">
                {editIndex !== null ? "Edit Vehicle Details" : "Register New Vehicle"}
              </h2>

              <p className="mt-2 text-xs leading-5 text-[#89958d]">
                {editIndex !== null
                  ? "Update the information of your selected vehicle."
                  : "Enter the vehicle details to add it to your inventory."}
              </p>

            </div>

            <span className="w-fit rounded-lg border border-[#d8e8dd] bg-[#edf5ef] px-4 py-2.5 text-[10px] font-bold tracking-[0.1em] text-[#28745b]">
              {editIndex !== null ? "✎  EDIT MODE" : "✦  NEW ENTRY"}
            </span>

          </div>

          {/* SECTION 01 */}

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
                <label className={labelClass}>
                  Car Brand <span className="text-red-500">*</span>
                </label>

                <select
                  name="carBrand"
                  value={carBrand}
                  className={`${inputClass} ${errorClass("carBrand")}`}
                  onChange={(e) => setCarBrand(e.target.value)}
                >
                  <option value="" disabled>Select Brand</option>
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

              {/* FUEL TYPE */}

              <div className="sm:col-span-2 lg:col-span-3">

                <label className={labelClass}>
                  Fuel Type <span className="text-red-500">*</span>
                </label>

                <div className="flex flex-wrap gap-3">

                  {["Petrol", "Diesel", "CNG", "Electric (EV)", "Hybrid"].map(
                    (fuel) => (
                      <label
                        key={fuel}
                        className={`flex min-w-[115px] cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3.5 text-xs font-bold transition-all duration-200 ${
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
                          onChange={(e) => setCarFuel(e.target.value)}
                          className="h-4 w-4 accent-[#27866b]"
                        />
                        {fuel}
                      </label>
                    ),
                  )}

                </div>

                {errorText("carFuel")}

              </div>

              {/* COLORS */}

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
                        onChange={(e) => {
                          const checked = e.target.checked;

                          setCarColor((state) =>
                            checked
                              ? [...state, color]
                              : state.filter((c) => c !== color),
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

          {/* SECTION 02 - PRICE */}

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

              <label className={labelClass}>
                Ex-Showroom Price (₹) <span className="text-red-500">*</span>
              </label>

              <div className="relative">

                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base font-bold text-[#27866b]">
                  ₹
                </span>

                <input
                  type="number"
                  name="carPrice"
                  value={carPrice || ""}
                  onChange={(e) => setCarPrice(Number(e.target.value))}
                  placeholder="Enter vehicle price"
                  className={`h-[50px] w-full rounded-xl border border-[#e1e9e3] bg-[#f8faf8] pl-11 pr-4 text-sm font-bold text-[#24342d] outline-none transition-all hover:border-[#9bb9a5] hover:bg-white focus:border-[#27866b] focus:bg-white focus:ring-4 focus:ring-[#27866b]/10 ${errorClass("carPrice")}`}
                />

              </div>

              {errorText("carPrice")}

            </div>

          </section>

          {/* SECTION 03 - LOCATION */}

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
                  State / Union Territory <span className="text-red-500">*</span>
                </label>

                <select
                  name="carState"
                  value={carState}
                  className={`${inputClass} ${errorClass("carState")}`}
                  onChange={(e) => setCarState(e.target.value)}
                >
                  <option value="" disabled>Select State</option>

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

          {/* SECTION 04 - CONTACT */}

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

          {/* SECTION 05 - ADDITIONAL DETAILS */}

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

              {/* DESCRIPTION */}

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
                  className={`w-full resize-y rounded-xl border border-[#e1e9e3] bg-[#f8faf8] px-4 py-4 text-sm leading-7 text-[#24342d] outline-none transition-all placeholder:text-[#9ba89e] hover:border-[#9bb9a5] hover:bg-white focus:border-[#27866b] focus:bg-white focus:ring-4 focus:ring-[#27866b]/10 ${errorClass("carDescription")}`}
                />

                {errorText("carDescription")}

              </div>

              {/* IMAGE URL */}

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

                {/* IMAGE PREVIEW */}

                {carImage && (

                  <div className="mt-5 overflow-hidden rounded-2xl border border-[#e1e9e3] bg-[#f8faf8] p-3 sm:max-w-[490px]">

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
                      alt="Car Preview"
                      className="h-56 w-full rounded-xl border border-[#e1e9e3] bg-white object-cover"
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

          {/* FORM ACTIONS */}

          <div className="flex flex-col-reverse gap-3 border-t border-[#edf1ed] bg-[#f8faf8] px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">

            <p className="hidden text-xs font-medium text-[#8b988f] sm:block">
              <span className="text-red-500">*</span> Required fields
            </p>

            <div className="flex flex-col-reverse gap-3 sm:flex-row">

              <button
                type="button"
                onClick={resetForm}
                className="h-[49px] rounded-xl border border-[#dfe7e0] bg-white px-7 text-xs font-bold text-[#5c6b61] transition-all duration-200 hover:border-[#aabdaf] hover:bg-[#edf3ee] active:scale-[0.98]"
              >
                {editIndex !== null ? "Cancel Editing" : "Reset Form"}
              </button>

              <button
                type="submit"
                className="group flex h-[49px] items-center justify-center gap-3 rounded-xl bg-[#153d35] px-8 text-xs font-bold tracking-wide text-white shadow-lg shadow-[#153d35]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#21634f] hover:shadow-xl active:translate-y-0 active:scale-[0.98]"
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

          {/* INVENTORY HEADER */}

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

              <div className="flex min-w-[150px] items-center gap-3 rounded-xl border border-[#e2eae4] bg-[#f8faf8] px-4 py-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e8f1eb] text-lg text-[#28745b]">
                  ◈
                </div>

                <div>
                  <p className="text-[10px] font-semibold text-[#89958d]">
                    Total Vehicles
                  </p>

                  <p className="mt-0.5 text-xl font-bold text-[#24342d]">
                    {allCarData.length.toString().padStart(2, "0")}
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

          {/* INVENTORY TABLE */}

          {allCarData.length > 0 ? (

            <div className="w-full overflow-x-auto">

              <table className="w-full min-w-[1400px] border-collapse text-left">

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
                        className="whitespace-nowrap px-3 py-5 text-center text-[9px] font-extrabold uppercase tracking-[0.1em] text-[#718077]"
                      >
                        {heading}
                      </th>

                    ))}

                  </tr>

                </thead>

                <tbody className="divide-y divide-[#edf1ed]">

                  {allCarData.map((car, index) => (

                    <tr
                      key={index}
                      className="group transition-colors duration-200 hover:bg-[#f5f9f5]"
                    >

                      {/* NUMBER */}

                      <td className="px-4 py-5 text-center">

                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf3ee] text-[10px] font-extrabold text-[#52715d] transition-colors group-hover:bg-[#dcebe0] group-hover:text-[#17634c]">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                      </td>

                      {/* IMAGE */}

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

                      {/* BRAND */}

                      <td className="px-3 py-5 text-center">
                        <span className="text-xs font-bold text-[#283a30]">
                          {car.carBrand}
                        </span>
                      </td>

                      {/* MODEL */}

                      <td className="px-3 py-5 text-center">
                        <span className="text-xs font-semibold text-[#607067]">
                          {car.carModel}
                        </span>
                      </td>

                      {/* YEAR */}

                      <td className="px-3 py-5 text-center">
                        <span className="rounded-lg bg-[#f0f4f0] px-2.5 py-1.5 text-[10px] font-bold text-[#52635a]">
                          {car.carYear}
                        </span>
                      </td>

                      {/* FUEL */}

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

                      {/* COLORS */}

                      <td className="px-3 py-5">

                        <div className="flex max-w-[150px] flex-wrap justify-center gap-1.5">

                          {car.carColor.map((color: string) => (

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

                      {/* PRICE */}

                      <td className="px-3 py-5 text-center">
                        <span className="whitespace-nowrap text-xs font-extrabold text-[#17634c]">
                          ₹{car.carPrice.toLocaleString("en-IN")}
                        </span>
                      </td>

                      {/* CITY */}

                      <td className="px-3 py-5 text-center">
                        <span className="text-xs font-medium text-[#607067]">
                          {car.carCity}
                        </span>
                      </td>

                      {/* STATE */}

                      <td className="px-3 py-5 text-center">
                        <span className="text-xs font-medium text-[#607067]">
                          {car.carState}
                        </span>
                      </td>

                      {/* EMAIL */}

                      <td className="max-w-[160px] break-all px-3 py-5 text-center">
                        <span className="text-[10px] font-semibold text-[#28745b]">
                          {car.carEmail}
                        </span>
                      </td>

                      {/* DESCRIPTION */}

                      <td className="max-w-[180px] px-3 py-5">
                        <p className="line-clamp-3 text-[11px] leading-5 text-[#849087]">
                          {car.carDescription}
                        </p>
                      </td>

                      {/* ACTIONS */}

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

            /* EMPTY STATE */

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

          {/* TABLE FOOTER */}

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
