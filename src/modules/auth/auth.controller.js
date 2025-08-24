import { AuthService } from "./auth.service.js";

export const AuthController = {
    register: async (req, res, next) => {
        try {
            const { name, email, password } = req.body;
            const user = await AuthService.register(name, email, password);
            res.status(201).json({ success: true, user });
        } catch (err) {
            next(err);
        }
    },

    login: async (req, res, next) => {
        try {
            const { email, password } = req.body;
            const data = await AuthService.login(email, password);
            res.status(200).json({ success: true, ...data });
        } catch (err) {
            next(err);
        }
    },

    profile: async (req, res, next) => {
        try {
            const user = await AuthService.getProfile(req.user.id);
            res.status(200).json({ success: true, user });
        } catch (err) {
            next(err);
        }
    },
};
