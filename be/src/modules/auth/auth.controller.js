import argon2 from "argon2";
import { get_user } from "./auth.service.js";
import { generate_token } from "../../config/jwt.js";
import { is_producer } from "../../middleware/auth.middleware.js";

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await get_user(email);
        if(!user) return res.status(404).json({
            message: "Email tidak terdaftar"
        });

        const valid_password = await argon2.verify(user.password, password);
        if (!valid_password) return res.status(401).json({
            message: "Password salah"
        });

        const token = generate_token({
            id: user.id,
            email: user.email, 
            username: user.username,
            is_producer: user.is_producer
        });

        // cookies.set('session', token, {expires: new Date(Date.now() + 60 * 60 * 1000), httpOnly: true})        
        const role = is_producer === 1 ? 'producer' : 'distributor';
        const expires_time = new Date(Date.now() + 60 * 60 * 1000);
        res.cookie('role', role);
        res.cookie('session', token, {
            httpOnly: true, 
            expires: expires_time
        })

        return res.json({
            token: token, 
            message: "Berhasil Login"
        })

    } catch (e) {
        return res.status(500).json({
            message: `Gagal Login: ${e.message}`
        })
    }
}

export const get_role = async (req, res) => {
    try {

        const is_producer = req.user.is_producer;
        const role = is_producer ? 'producer' : 'distributor';

        return res.json({
            'role': role
        });

    } catch (e) {
        return res.status(500).json({
            'message': `Gagal mendapatkan role: ${e.message}`
        })
    }
}