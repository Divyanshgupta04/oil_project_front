import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AddressSaver = ({ setAddressSaved, addressSaved, setAddress, address }) => {
  const [isFetching, setIsFetching] = useState(false);
  const [fieldsEditable, setFieldsEditable] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Handle pincode with validation
    if (name === "pinCode") {
      // Only allow numeric input for pincode
      const numericValue = value.replace(/[^0-9]/g, '');
      setAddress((prev) => ({ ...prev, [name]: numericValue }));
      
      // Clear city and state when pincode changes
      if (numericValue.length < 6) {
        setAddress((prev) => ({ ...prev, city: '', state: '' }));
        setFieldsEditable(false);
      }
      
      // Auto-fetch when pincode is 6 digits
      if (numericValue.length === 6) {
        fetchCityAndState(numericValue);
      }
    } 
    // Handle mobile number with validation
    else if (name === "mobileNumber") {
      // Only allow numeric input for mobile number
      const numericValue = value.replace(/[^0-9]/g, '');
      setAddress((prev) => ({ ...prev, [name]: numericValue }));
    }
    // Handle other fields normally
    else {
      setAddress((prev) => ({ ...prev, [name]: value }));
    }
  };

  const fetchCityAndState = async (pinCode) => {
    setIsFetching(true);
    try {
      const response = await fetch(
        `https://api.zippopotam.us/IN/${pinCode}`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data && data.places && data.places.length > 0) {
        const place = data.places[0];
        setAddress((prev) => ({
          ...prev,
          city: place['place name'],
          state: place['state'],
        }));
        setFieldsEditable(false); // Auto-filled, so keep read-only
      } else {
        alert("Invalid pin code. Please try again.");
        setFieldsEditable(true); // Allow manual entry
      }
    } catch (error) {
      console.error("Error fetching city and state:", error);
      alert("Unable to fetch location details. Please enter city and state manually.");
      setFieldsEditable(true); // Allow manual entry
    } finally {
      setIsFetching(false);
    }
  };

  const handleSaveAddress = async () => {
    const { name, mobileNumber, pinCode, houseAddress, locality, city, state } =
      address;

    if (
      name &&
      mobileNumber &&
      pinCode &&
      houseAddress &&
      locality &&
      city &&
      state
    ) {
      setIsFetching(true);
      try {
        // Use the environment variable for the API URL
        const apiUrl = import.meta.env.VITE_BACKEND_HOST_URL;  // This is how we access the env variable in Vite
        const response = await axios.post(
          `${apiUrl}/api/address/save`, // Use the dynamic URL here
          address
        );
        console.log(response.data);
        setAddressSaved(true);
        navigate("/cart");
      } catch (error) {
        console.error("Error saving address:", error);
        alert("Failed to save address. Please try again.");
      } finally {
        setIsFetching(false);
      }
    } else {
      alert("Please fill all fields correctly.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-pink-50 p-4">
      <div className="w-full max-w-md p-6 bg-white shadow-lg rounded-lg sm:max-w-lg mt-16 md:max-w-xl">
        <h2 className="text-2xl font-bold mb-4 text-center text-pink-600">
          Add New Address
        </h2>
        {!addressSaved ? (
          <>
            <h3 className="text-lg font-semibold mb-3 text-pink-600">
              Contact Details
            </h3>
            <input
              type="text"
              name="name"
              placeholder="Name*"
              value={address.name}
              onChange={handleChange}
              className="w-full p-3 mb-3 border border-gray-300 rounded-lg focus:outline-none"
            />
            <input
              type="text"
              name="mobileNumber"
              placeholder="Mobile Number*"
              maxLength={10}
              value={address.mobileNumber}
              onChange={handleChange}
              className="w-full p-3 mb-3 border border-gray-300 rounded-lg focus:outline-none"
            />
            <h3 className="text-lg font-semibold mb-3 text-pink-600">
              Address
            </h3>
            <input
              type="text"
              name="pinCode"
              placeholder="Pin Code*"
              maxLength={6}
              value={address.pinCode}
              onChange={handleChange}
              className="w-full p-3 mb-3 border border-gray-300 rounded-lg focus:outline-none"
            />
            <input
              type="text"
              name="houseAddress"
              placeholder="Address (House No, Building, Street, Area)*"
              value={address.houseAddress}
              onChange={handleChange}
              className="w-full p-3 mb-3 border border-gray-300 rounded-lg focus:outline-none"
            />
            <input
              type="text"
              name="locality"
              placeholder="Locality / Town*"
              value={address.locality}
              onChange={handleChange}
              className="w-full p-3 mb-3 border border-gray-300 rounded-lg focus:outline-none"
            />
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                name="city"
                placeholder="City / District*"
                value={address.city || ''}
                onChange={handleChange}
                className={`flex-1 p-3 mb-3 border border-gray-300 rounded-lg focus:outline-none ${
                  !fieldsEditable ? 'bg-gray-50' : 'bg-white'
                }`}
                readOnly={!fieldsEditable}
              />
              <input
                type="text"
                name="state"
                placeholder="State*"
                value={address.state || ''}
                onChange={handleChange}
                className={`flex-1 p-3 mb-3 border border-gray-300 rounded-lg focus:outline-none ${
                  !fieldsEditable ? 'bg-gray-50' : 'bg-white'
                }`}
                readOnly={!fieldsEditable}
              />
            </div>
            {fieldsEditable && (
              <p className="text-sm text-orange-600 mb-3">
                ℹ️ Please enter city and state manually
              </p>
            )}
            <button
              onClick={handleSaveAddress}
              disabled={isFetching}
              className={`w-full py-2 rounded-lg ${
                isFetching ? "bg-gray-400" : "bg-pink-500 hover:bg-pink-600"
              } transition text-white`}
            >
              {isFetching ? "Saving..." : "Add Address"}
            </button>
          </>
        ) : (
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4 text-pink-600">
              Address Saved!
            </h3>
            <p className="text-gray-600 mb-2">
              <strong>Name:</strong> {address.name}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Mobile:</strong> {address.mobileNumber}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>House Address:</strong> {address.houseAddress}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>Locality:</strong> {address.locality}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>City:</strong> {address.city}
            </p>
            <p className="text-gray-600 mb-2">
              <strong>State:</strong> {address.state}
            </p>
            <p className="text-gray-600">
              <strong>Pin Code:</strong> {address.pinCode}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddressSaver;
