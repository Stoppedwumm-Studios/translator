const e = require("express")
const app = e()

app.use(e.static("public"))

app.listen(3000, () => {
    console.log("Server is running on port 3000")
})

app.get("/api/readFile/:filename", (req, res) => {
    const fs = require("fs")
    const path = require("path")
    const filename = req.params.filename
    const filePath = path.join(__dirname, "langFile", filename)
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            res.status(500).json({ error: "File not found" })
        } else {
            res.json({ content: data })
        }
    })
})