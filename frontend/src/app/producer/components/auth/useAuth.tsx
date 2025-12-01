"use client";
import { useContext } from "react";
import { auth_context } from "./AuthContext";
import axios from "axios";
import { api_general } from "@/lib/axios/api_general";
import { AuthContextType } from "./AuthContext";

export const useAuth = (): AuthContextType  => {
    return useContext(auth_context)
};