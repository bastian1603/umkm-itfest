import { prisma } from "../../config/db.js";

export const requester_application = async (user_id, query) => {
    return await prisma.application.findMany({
        where: {
            requester_id: user_id,
            title: {
                contains: query
            }
        },
    });
};

export const reqeuested_application = async (id) => {
    return await prisma.application.findMany({
        where: {
            requested_id: id
        }
    });
};

export const create = async (data) => {
    return await prisma.application.create({
        data: data
    });
}

export const index = async () => {
    return await prisma.application.findMany()
}

export const show = async (id) => {
    return await prisma.application.findUnique({
        where: {
            id: id
        }
    })
}

export const update = async (id, data) => {
    return await prisma.application.update({
        where: {
            id:id
        },
        data: data
    })
}

export const destroy = async (id) => {
    return await prisma.application.destroy({
        where: {
            id:id
        }
    });
}

export const set_read = async (id, user_id) => {
    return await prisma.application.update({
        where: {
            id: id,
            requested_id: user_id
        },
        data: {
            is_readed: true
        }
    });
}