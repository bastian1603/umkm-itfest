import * as user_service from "./user.service.js";
import * as producer_service from "../producer/producer.service.js";
import argon2 from "argon2";



const hash = async (plain) => {
    return await argon2.hash(plain);
};

const verify = async (hashed, plain) => {
    return await argon2.verify(hashed, plain)
}


export const get_users = async (req, res) => {
    try {
        const users = await user_service.get_all_users();
        res.json(users);
    }catch (e) {
        res.status(500).json({ message: e.message });
    }
};


export const show = async (req, res) => {
    try {
        const user = await user_service.get_user(parseInt(req.params.id));
        const producer = await producer_service.show(parseInt(req.params.id))
        res.json([
            user, producer
        ]);
    }catch (e) {
        res.status(500).json({ message: e.message });

    }
}


export const create = async (req, res) => {
    try {
        const body = req.body;

        if (body.password !== body.password_confirm) {
            throw new Error("password dan konfirmasi password tidak sama")
        }

        const user_email = user_service.check_email(body.email);

        if (!user_email) throw new Error("Email sudah digunakan");

        const datas = {
            username: body.username,
            email: body.email,
            password: await hash(body.password),
            website: body.website || null,
            address: body.address || null,
            profile_pic: body.profile_pic || null, 
            detail: body.detail || null,
            is_producer: body.is_producer === 'Producer' ? true : false
        }

        const user = await user_service.regist(datas);
        let a = [
            user
        ]
        if(user.is_producer === 1) {
            // role producer
            const role_datas = {
                user_id: user.id,
                status: true,
                factory_location: "aaa"
            };
            const producer = await producer_service.create(role_datas);
            a.push(producer);   
        }else {
            // role distributor
            // const role_datas = {
            //     user_id: user.id,
            //     status: 1,
            //     factory_location: "aaa"
            // }
            // const producer = distributor_datas(producer_datas);
        }

        res.status(201).json(a);


    }catch (e) {
        res.status(500).json({ message: e.message });
    }
}


export const update = async (req, res) => {
    try {
        const user_id = parseInt(req.params.id);
        const body = req.body;
        const datas = {
            username: body.username,
            email: body.email,
            website: body.website,
            address: body.address,
            profile_pic: body.profile_pic, 
            detail: body.detail
        }
        const user = await user_service.update(user_id, datas);

        res.json({
            message: "Berhasil mengubah data user",
            result: user 
        });
    }catch (e) {
        res.status(500).json({
            message: `Gagal mengubah data user: ${e.message}`
        });
    }
}


export const destroy = async (req, res) => {
    try {
        const user_id = parseInt(req.params.id)
        const result = await user_service.destroy(user_id);

        res.json({
            message: "Berhasil menghapus akun",
            result: result
        })
    }catch (e) {
        res.status(500).json({
            message: `Gagal menghapus akun: ${e.message}`
        });
    }
}


export const login = async (req, res) => {
    try {
        
    }catch (e) {
        res.status(500).json({
            message: `Gagal Login : ${e}`
        });
    }
}


export const logout = async (req, res) => {
    try {
        
    }catch (e) {
        res.status(500).json({
            message: `Gagal Login : ${e}`
        });
    }
}

