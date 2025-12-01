import { application } from "express";
import * as application_service from "./application.service.js";

export const index = async (req, res) =>{
    try {
        const user_id = parseInt(req.user.id);

        const applications = await application_service.index(user_id, req.body.query);

        return res.json({
            'applications': applications
        })        
    }catch (e) {
        return res.status(500).json({
            message: `Gagal mengambil data application: ${e.message}`
        })
    }
}

export const show = async (req, res) => {
    try {
        const app_id = parseInt(req.params.id);
        const application = await application_service.show(app_id);
        const user_id = req.user.id;

        if (application.requested_id === user_id && !application.is_readed) {
            const application_update = await application_service.set_read(app_id, user_id);
        }

        return res.json({
            result: application
        });

    }catch (e) {
        return res.status(500).json({
            message: "Gagal mengirim application"
        });
    }
}

export const create = async (req, res) => {
    try {

        const data = req.body;
        data.requester_id = req.user.id;
        
        console.log("a")

        if (data.requested_id == data.requester_id) {
            throw Error("Tidak bisa melakukan request kepada akun sendiri");
        }

        data.timestamps = new Date();
        data.status = 0;

        const application = await application_service.create(data);

        return res.json({
            message: "Berhasil mengirimkan application",
            result: application
        })
    } catch (e) {
        return res.status(500).json({
            message: "Gagal mengirim application: " + e
        });
    }
}

export const update = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const data = req.body;

         
        const application = application_service.update(id, data);
        
        return res.json({
            message: "Berhasil mengubah application"
        });

    } catch (e) {
        return res.status(500).json({
            message: "Gagal mengubah application"
        });        
    }
}


export const destroy = async (req, res) => {
    try {
        const id = parseInt(req.params.id);       
        
        const app = application_service.destroy(id);

        return res.json({
            message: "Berhasil menghapus application"
        })
    } catch (e) {
        return res.status(500).json({
            message: "Gagal menghapus application"
        });
    }
}


export const acc = async (req, res) => {
    try {
        const app_id = parseInt(req.params.id);
        const user_id = req.user.id;

        const app = await application_service.show(app_id);

        if (app.requested_id !== user_id){
            throw new Error("Anda tidak bisa mengubah data ini, bukan ditujukan untuk anda!");
        }

        const body = req.body;
        body.status = 1;
        const updated_app = await application_service.update(app_id, body);

    }catch(e) {
        return res.status(500).json({
            message: "Gagal menyetujui application: " + e.message
        });
    }
}

export const rej = async (req, res) => {
    try {
        const app_id = parseInt(req.params.id);
        const user_id = req.user.id;

        const app = await application_service.show(app_id);

        if (app.requested_id !== user_id){
            throw new Error("Anda tidak bisa mengubah data ini, bukan ditujukan untuk anda!");
        }

        const body = req.body;
        body.status = -1;
        const updated_app = await application_service.update(app_id, body);

    }catch(e) {
        return res.status(500).json({
            message: "Gagal menyetujui application: " + e.message
        });
    }
}