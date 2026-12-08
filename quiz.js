function getMonthName(mona) {
    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];

    if (
        mona < 1 || mona > 12) {
        return "Invalid Month";
    }

    return months[mona - 1];
}

module.exports = getMonthName;