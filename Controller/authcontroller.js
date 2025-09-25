const bcrypt = require("bcrypt");
const db = require("../models"); // pastikan models sudah ada
const User = db.User; // model user

exports.loginPage = (req, res) => {
res.render("login", { error: null });
};

exports.login = async (req, res) => {
const { username, password } = req.body;

try {
    const user = await User.findOne({ where: { username } });
    if (!user) {
    return res.render("login", { error: "User tidak ditemukan" });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
    return res.render("login", { error: "Password salah" });
    }

    // Simpan data ke session
    req.session.user = {
    id: user.id,
    username: user.username,
    role: user.role,
    };

    // Redirect sesuai role
    if (user.role === "superadmin") {
    return res.redirect("/dashboard/superadmin");
    } else if (user.role === "admin") {
    return res.redirect("/dashboard/admin");
    } else {
    return res.redirect("/dashboard/user");
    }
} catch (err) {
    console.error(err);
    res.render("login", { error: "Terjadi kesalahan" });
}
};

exports.logout = (req, res) => {
req.session.destroy(() => {
    res.redirect("/auth/login");
});
};
