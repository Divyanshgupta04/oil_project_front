import {
  FaGooglePlay,
  FaInstagram,
  FaMapMarkerAlt,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="py-6 px-5 max-w-5xl  ml-[218px]    w-[1290px] rounde bg-[#E8F1FD] flex justify-between items-center">
      {/* Profile Section */}
      <div className="flex items-center gap-4">
        <img
          className="w-16 h-16 rounded-full bg-red-400"
          src="https://plus.unsplash.com/premium_photo-1739786995646-480d5cfd83dc?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Profile"
        />
      </div>

      {/* Quick Links Section */}
      <div className="text-center">
        <h4 className="font-bold text-gray-800 mb-2">Quick Links</h4>
        <ul className="space-y-1">
          <li>
            <Link to="/terms" className="text-blue-600 hover:underline">
              Terms & Conditions
            </Link>
          </li>
          <li>
            <Link to="/privacy" className="text-blue-600 hover:underline">
              Privacy Policy
            </Link>
          </li>
          <li>
            <Link to="/refunds" className="text-blue-600 hover:underline">
              Refunds & Cancellation Policy
            </Link>
          </li>
        </ul>
      </div>

      {/* Download App & Social Media */}
      <div className="text-right">
        <h4 className="font-bold text-gray-800 mb-2">Download App</h4>
        <div className="mb-4">
          <button className="border rounded-lg bg-black text-white px-4 py-2 flex items-center">
            <FaGooglePlay className="mr-2" /> Get it on Google Play
          </button>
        </div>
        <h4 className="font-bold text-gray-800 mb-2">Follow us</h4>
        <div className="flex items-center gap-3 text-xl">
          <FaTwitter className="text-gray-500 hover:text-gray-800 cursor-pointer" />
          <FaMapMarkerAlt className="text-gray-500 hover:text-gray-800 cursor-pointer" />
          <FaYoutube className="text-gray-500 hover:text-gray-800 cursor-pointer" />
          <FaInstagram className="text-gray-500 hover:text-gray-800 cursor-pointer" />
        </div>
        <div className="mt-2 text-sm text-gray-600">
          Powered by{" "}
          <span className="font-bold text-blue-600">{"CODE"}</span>
        </div>
      </div>
    </div>
  );
}

export default Footer;
