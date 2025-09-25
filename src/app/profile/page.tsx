"use client";
import React, { useEffect, useState } from "react";
import { User, Mail, Calendar, Settings } from "lucide-react";

function Profile() {
  const [user, setUser] = useState<{ name: string; email: string; picture?: string } | null>(null);
  
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      
      setUser({
        name: payload.name,
        email: payload.email,
        picture: payload.picture,
      });
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="w-72 h-72 bg-white/10 rounded-full absolute -top-10 -left-10 blur-3xl animate-pulse"></div>
        <div className="w-72 h-72 bg-white/10 rounded-full absolute bottom-0 right-0 blur-3xl animate-pulse"></div>
      </div>

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 relative z-10 text-center">
        <div className="flex justify-center mb-4">
          {user?.picture ? (
            <img
              src={user.picture}
              alt={user.name}
              className="w-24 h-24 rounded-full shadow-md"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-indigo-200 flex items-center justify-center text-indigo-700 text-4xl font-bold shadow-md">
              {user?.name?.[0] || "?"}
            </div>
          )}
        </div>

        <h2 className="text-xl font-bold text-gray-800">{user?.name || "Guest"}</h2>
        <p className="text-gray-500 text-sm mb-6">{user?.email || "No email"}</p>

        <div className="space-y-3 text-left">
          <div className="flex items-center gap-3 p-3 border rounded-xl bg-gray-50">
            <User className="text-gray-500 w-5 h-5" />
            <span className="text-gray-700">{user?.name || "Unknown"}</span>
          </div>
          <div className="flex items-center gap-3 p-3 border rounded-xl bg-gray-50">
            <Mail className="text-gray-500 w-5 h-5" />
            <span className="text-gray-700">{user?.email || "Unknown"}</span>
          </div>
          <div className="flex items-center gap-3 p-3 border rounded-xl bg-gray-50">
            <Calendar className="text-gray-500 w-5 h-5" />
            <span className="text-gray-700">Joined: Sep 2025</span>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button className="flex-1 py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-all shadow-md">
            Edit Profile
          </button>
          <button className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-all shadow-md">
            <Settings className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
