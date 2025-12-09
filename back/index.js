const cors = require("cors")
const express = require("express")
const pool = require("./indexbd.js")
const bcrypt = require("bcryptjs")
const PORT = process.env.PORT || 3000
const app = express()

const corsOptions = {
    origin: ["http://localhost:5173", "http://localhost:5174"], 
    credentials: true
}

app.use(cors(corsOptions))
app.use(express.json())
app.get("/table1", async (req, res) => {
    try {
        const addToods = await pool.query("SELECT * FROM table1")
        res.json(addToods.rows)
    }
    catch(err) {
        console.error(err.message)
        res.status(500).json({ error: "Server error" })
    }
})

app.post("/applications", async (req, res) => {
    try {
        const { name, phone } = req.body
        
        // Валидация
        if (!name || !phone) {
            return res.status(400).json({ 
                success: false, 
                message: "Все поля обязательны для заполнения" 
            })
        }

        // Добавляем заявку в базу
        const newApplication = await pool.query(
            "INSERT INTO applications (name, phone) VALUES ($1, $2) RETURNING *",
            [name, phone]
        )

        res.json({
            success: true,
            message: "Заявка успешно отправлена!",
            data: newApplication.rows[0]
        })
        
    } catch(err) {
        console.error("Error adding application:", err.message)
        res.status(500).json({ 
            success: false, 
            message: "Ошибка сервера при отправке заявки" 
        })
    }
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
