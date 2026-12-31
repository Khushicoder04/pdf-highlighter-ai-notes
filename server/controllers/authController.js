const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendEmail = require("../services/emailService");
async function register(req, res) {
    try {
        const { name, email, password } = req.body || {};

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const userName = name.trim();
        const userEmail = email.trim().toLowerCase();

        if (!userName || !userEmail || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail)) {
            return res.status(400).json({
                message: "Enter a valid email address"
            });
        }

        if (password.length < 8 || Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                message: "Invalid password length"
            });
        }

        const existingUser = await User.findOne({
            email: userEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name: userName,
            email: userEmail,
            password: hashedPassword
        });

        return res.status(201).json({
            message: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        console.error("Registration error:", error.message);

        return res.status(500).json({
            message: "Registration failed"
        });
    }
}
async function login(req, res) {
    try {
        const { email, password } = req.body || {};

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+password");

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error.message);

        return res.status(500).json({
            message: "Login failed"
        });
    }
}
async function getProfile(req, res) {
    return res.status(200).json({
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role,
            createdAt: req.user.createdAt
        }
    });
}
async function updateProfile(req, res) {
    try {
        const { name, email } = req.body || {};

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            !name.trim() ||
            !email.trim()
        ) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        const userEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail)) {
            return res.status(400).json({
                message: "Invalid email address"
            });
        }

        const existingUser = await User.findOne({
            email: userEmail,
            _id: { $ne: req.user._id }
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already in use"
            });
        }

        const user = req.user;

        user.name = name.trim();
        user.email = userEmail;

        await user.save();

        return res.status(200).json({
            message: "Profile updated successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already in use"
            });
        }

        console.error("Profile update error:", error.message);

        return res.status(500).json({
            message: "Unable to update profile"
        });
    }
}
async function changePassword(req, res) {
    try {
        const { currentPassword, newPassword } = req.body || {};

        if (
            typeof currentPassword !== "string" ||
            typeof newPassword !== "string" ||
            !currentPassword ||
            !newPassword
        ) {
            return res.status(400).json({
                message: "Both passwords are required"
            });
        }

        if (
            newPassword.length < 8 ||
            Buffer.byteLength(newPassword) > 72
        ) {
            return res.status(400).json({
                message: "Invalid new password length"
            });
        }

        const user = await User.findById(
            req.user._id
        ).select("+password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Current password is incorrect"
            });
        }

        if (await bcrypt.compare(newPassword, user.password)) {
            return res.status(400).json({
                message: "Choose a different password"
            });
        }

        user.password = await bcrypt.hash(newPassword, 12);

        await user.save();

        return res.status(200).json({
            message: "Password changed successfully"
        });

    } catch (error) {
        console.error("Password change error:", error.message);

        return res.status(500).json({
            message: "Unable to change password"
        });
    }
}
async function forgotPassword(req, res) {
    try {
        const { email } = req.body || {};

        if (typeof email !== "string" || !email.trim()) {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        const message = "If the email is registered, a reset link will be sent";

        if (!user) {
            return res.status(200).json({ message });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");

        user.resetPasswordTokenHash = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        user.resetPasswordExpires = new Date(
            Date.now() + 15 * 60 * 1000
        );

        await user.save();

        const resetLink =
            `${process.env.CLIENT_URL}/reset-password?token=${resetToken}`;

        await sendEmail(
            user.email,
            "Reset your PDF Highlighter password",
            `Click the link below to reset your password:\n\n${resetLink}\n\nThis link expires in 15 minutes.`
        );

        return res.status(200).json({ message });

    } catch (error) {
        console.error("Forgot password error:", error.message);

        return res.status(500).json({
            message: "Unable to process password reset"
        });
    }
}
async function resetPassword(req, res) {
    try {
        const { token, password } = req.body || {};

        if (
            typeof token !== "string" ||
            typeof password !== "string" ||
            !token ||
            !password
        ) {
            return res.status(400).json({
                message: "Token and password are required"
            });
        }

        if (
            password.length < 8 ||
            Buffer.byteLength(password) > 72
        ) {
            return res.status(400).json({
                message: "Invalid password length"
            });
        }

        const tokenHash = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.findOneAndUpdate(
            {
                resetPasswordTokenHash: tokenHash,
                resetPasswordExpires: { $gt: new Date() }
            },
            {
                $set: {
                    password: hashedPassword
                },
                $unset: {
                    resetPasswordTokenHash: "",
                    resetPasswordExpires: ""
                }
            }
        );

        if (!user) {
            return res.status(400).json({
                message: "Invalid or expired reset token"
            });
        }

        return res.status(200).json({
            message: "Password reset successfully"
        });

    } catch (error) {
        console.error("Reset password error:", error.message);

        return res.status(500).json({
            message: "Unable to reset password"
        });
    }
}
module.exports = {
    register,
    login,
    getProfile,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword
};