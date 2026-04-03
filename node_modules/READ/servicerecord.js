app.get("/servicerecord", (req, res) => {
    const sql = "SELECT * FROM ServiceRecord";
    db.query(sql, (err, result) => {
        if (err) return res.json(err);
        res.json(result);
    });
});