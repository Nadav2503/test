const express = require("express");
const path = require("path");
const doctors = require('./data/doctors.json')
const articles = require('./data/articles.json')
const language = require('./data/language.json')

const app = express();
const publicPath = path.resolve(__dirname, "front");

app.use(express.static(publicPath));
app.use(express.json());

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

app.get("/api/doctors", (req, res) => {
    res.send(doctors);
});

app.get("/api/articles", (req, res) => {
    res.send(articles);
});

app.get("/api/language", (req, res) => {
    res.send(language);
});


const contacts = [];

app.post('/api/contact', (req, res) => {
    const { fullName, phone, email, doctorId } = req.body;

    const nameValidation = /^[A-Za-z\u0590-\u05FF ]{2,}$/;
    const phoneValidation = /^0\d{1,2}-?\d{6,8}$/;
    const emailValidation = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!fullName || !phone || !email) {
        return res.status(400).json({ error: 'Missing fields' });
    }

    if (!nameValidation.test(fullName)) {
        return res.status(400).json({ error: 'Invalid full name' });
    }

    if (!phoneValidation.test(phone)) {
        return res.status(400).json({ error: 'Invalid phone' });
    }

    if (!emailValidation.test(email)) {
        return res.status(400).json({ error: 'Invalid email' });
    }

    contacts.push({
        fullName,
        phone,
        email,
        doctorId
    });

    console.log('New contact message:', contacts[contacts.length - 1]);
    res.json({ ok: true });
});