function parsePrice(price) {

    return Number(
        price
            .replace("₺", "")
            .replace(/\./g, "")
            .replace(",", ".")
            .trim()
    );

}

module.exports = { parsePrice };