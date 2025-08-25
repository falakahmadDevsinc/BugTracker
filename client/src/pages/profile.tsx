import React, { useEffect, useState } from "react";
import { fetchProfileApi } from "../api/Profile/profileFetch";
import type { ProfileData } from "../interfaces";
import { getInitials } from "../utils/ProfileInitials";
import {
  User,
  Mail,
  Shield,
  Edit3,
  Settings,
  Activity,
  Award,
  Clock,
  FileText,
} from "lucide-react";

const Profile: React.FC = () => {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await fetchProfileApi();
        setProfile(data);
      } catch (err: unknown) {
        if (err instanceof Error) setError(err.message);
        else setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const getRoleConfig = (role?: string) => {
    switch (role?.toLowerCase()) {
      case "manager":
        return {
          color: "bg-purple-100 text-purple-800 border-purple-200",
          icon: <Shield className="w-4 h-4" />,
        };
      case "developer":
        return {
          color: "bg-blue-100 text-blue-800 border-blue-200",
          icon: <User className="w-4 h-4" />,
        };
      case "qualityassurance":
        return {
          color: "bg-green-100 text-green-800 border-green-200",
          icon: <Award className="w-4 h-4" />,
        };
      default:
        return {
          color: "bg-gray-100 text-gray-800 border-gray-200",
          icon: <User className="w-4 h-4" />,
        };
    }
  };
  const roleDescriptions: Record<string, string> = {
    manager:
      "As a Manager, this user coordinates teams, oversees project progress, and ensures bugs are tracked, prioritized, and resolved efficiently.",
    developer:
      "As a Developer, this user works on implementing new features, fixing bugs, and collaborating with QA to deliver reliable software.",
    qualityassurance:
      "As a Quality Assurance member, this user ensures the product meets quality standards by testing features, identifying bugs, and verifying fixes.",
  };

  const getAboutText = (role?: string) => {
    if (!role) return "This user contributes to the bug tracking system.";
    return (
      roleDescriptions[role.toLowerCase()] ||
      "This user plays a key role in the bug tracking system."
    );
  };

  const formatRole = (role?: string) => {
    if (!role) return "Unknown";
    return role === "qualityassurance"
      ? "Quality Assurance"
      : role.charAt(0).toUpperCase() + role.slice(1);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-24 h-24 bg-gray-200 rounded-full animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded w-48 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
            <div className="space-y-2 w-full">
              <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Something went wrong
            </h3>
            <p className="text-gray-600 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const roleConfig = getRoleConfig(profile?.role);

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Main Profile Card */}
        <div className="bg-base-100 rounded-3xl shadow-2xl overflow-hidden">
          {/* Header with Gradient Background */}
          <div className="bg-gradient-to-r from-primary via-secondary to-accent px-6 sm:px-8 pt-8 pb-24 relative hover:cursor-pointer">
            <div className="absolute top-4 right-4 flex gap-2">
              <button className="p-2 bg-base-200/20 hover:bg-base-200/30 rounded-full transition-colors duration-200">
                <Edit3 className="w-5 h-5 text-primary" />
              </button>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-base-200/10 rounded-full -translate-y-32 translate-x-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-base-200/10 rounded-full translate-y-24 -translate-x-24"></div>
          </div>

          {/* Profile Avatar - Overlapping the header */}
          <div className="relative px-6 sm:px-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-16 relative z-10">
              <div className="relative">
                <div
                  className="w-32 h-32 sm:w-40 sm:h-40 rounded-full 
  bg-gradient-to-br from-primary to-secondary 
  flex items-center justify-center 
  text-primary-content text-4xl sm:text-5xl font-bold 
  shadow-2xl border-4 border-base-100"
                >
                  {profile ? getInitials(profile.fullName) : "?"}
                </div>

                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                  <Activity className="w-4 h-4 text-white" />
                </div>
              </div>

              <div className="mt-4 sm:mt-0 sm:ml-6 text-center sm:text-left flex-1">
                <h1 className="text-3xl sm:text-4xl font-bold text-content/90 mb-2">
                  {profile?.fullName}
                </h1>
                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border font-medium ${roleConfig.color}`}
                >
                  {roleConfig.icon}
                  {formatRole(profile?.role)}
                </div>
              </div>
            </div>
          </div>

          {/* Profile Information */}
          <div className="px-6 sm:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Contact Information */}
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-content/90 mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" />
                    Contact Information
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-base-300 rounded-xl transition-colors">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Mail className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-content/90">Email Address</p>
                        <p className="font-medium text-content/90">
                          {profile?.email}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* About Section - you can add this if you have bio data */}
                <div>
                  <h3 className="text-xl font-semibold text-content/90 mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    About
                  </h3>
                  <div className="p-4 bg-base-200 rounded-xl">
                    <p className="text-base-content/80 leading-relaxed">
                      {getAboutText(profile?.role)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Stats & Actions */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-content/90 mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary" />
                    Quick Stats
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                      <div className="flex items-center justify-between">
                        <span className="text-blue-700 font-medium">
                          Account Status
                        </span>
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                          Active
                        </span>
                      </div>
                    </div>

                    <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-purple-600" />
                        <div>
                          <p className="text-sm text-purple-600">
                            Member Since
                          </p>
                          <p className="font-medium text-purple-800">
                            {new Date().getFullYear()}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Role-specific stats */}
                    {profile?.role === "developer" && (
                      <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                        <div className="flex items-center gap-3">
                          <Award className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="text-sm text-green-600">Projects</p>
                            <p className="font-medium text-green-800">
                              Active Developer
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {profile?.role === "manager" && (
                      <div className="p-4 bg-orange-50 rounded-xl border border-orange-200">
                        <div className="flex items-center gap-3">
                          <Shield className="w-5 h-5 text-orange-600" />
                          <div>
                            <p className="text-sm text-orange-600">Authority</p>
                            <p className="font-medium text-orange-800">
                              Team Manager
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {profile?.role === "qualityassurance" && (
                      <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-200">
                        <div className="flex items-center gap-3">
                          <Award className="w-5 h-5 text-indigo-600" />
                          <div>
                            <p className="text-sm text-indigo-600">Focus</p>
                            <p className="font-medium text-indigo-800">
                              Quality Control
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div>
                  <h3 className="text-xl font-semibold text-content/90 mb-4 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-primary" />
                    Actions
                  </h3>
                  <div className="space-y-3">
                    <button className="w-full flex items-center gap-3 p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors duration-200">
                      <Edit3 className="w-5 h-5" />
                      Edit Profile
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
