const User = require('../models/User.js')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')


class AuthController {

    static register = async (req, res) => {

        try {
            const { name, email, password } = req.body;
            const hashed = await bcrypt.hash(password, 10);
            const admin = await User.create({ name, email, password: hashed, role: 'admin' })
            res.status(201).json({ message: "Admin registered", adminId: admin._id });
        }
        catch (error) {
            console.log(error)
        }
    }

    static login = async (req, res) => {
        try {
            const { email, password } = req.body;
            const user = await User.findOne({ email });
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(400).json({ message: "Invalid credentials" });
            }
            const token = jwt.sign({ id: user._id, role: user.role },
                process.env.JWT_SECRET,
                { expiresIn: '1d' });

            res.cookie('token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 24 * 60 * 60 * 1000
            });
            res.status(200).json({
                message: "Login successful",
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });

        } catch (error) {
            console.log(error);
        }
    }

    static logout = (req, res) => {
        res.clearCookie("token");
        res.status(200).json({ message: "Logout successful" });
    }

    static changePassword = async (req, res) => {
        try {
            const { oldPassword, newPassword } = req.body;
            //console.log(req.body);
            const userId = req.user.id;
            //console.log(userId);
            const user = await User.findById(userId);
            //console.log(user);
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            const isMatch = await bcrypt.compare(oldPassword, user.password);
            if (!isMatch) {
                return res.status(400).json({ message: "Old password is incorrect" });
            }

            const hashed = await bcrypt.hash(newPassword, 10);
            user.password = hashed;
            await user.save();
            res.status(200).json({ message: "Password changed successfully" });

        }
        catch (error) {
            console.log(error);
        }
    }
    // ✅ PROFILE API (AUTO LOGIN)
    static profile = async (req, res) => {
        try {
            // authMiddleware se user aa raha hai
            const userId = req.user.id;

            const user = await User.findById(userId).select("-password");

            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            res.status(200).json({
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Server error" });
        }
    };
}

module.exports = AuthController