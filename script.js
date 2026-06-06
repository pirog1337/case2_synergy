function getDayOfWeek(date) {
    const days = ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];
    return days[date.getDay()];
}

function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return "Да";
    }
    return "Нет";
}

function calculateAge(birthDate) {
    const today = new Date(2026, 5, 6);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}

function generateDigitalDate(day, month, year) {
    const digits = {
        '0': ["***", "* *", "* *", "* *", "***"],
        '1': ["  *", "  *", "  *", "  *", "  *"],
        '2': ["***", "  *", "***", "* ", "***"],
        '3': ["***", "  *", "***", "  *", "***"],
        '4': ["* *", "* *", "***", "  *", "  *"],
        '5': ["***", "* ", "***", "  *", "***"],
        '6': ["***", "* ", "***", "* *", "***"],
        '7': ["***", "  *", "  *", "  *", "  *"],
        '8': ["***", "* *", "***", "* *", "***"],
        '9': ["***", "* *", "***", "  *", "***"],
        '.': ["   ", "   ", "   ", "   ", " * "]
    };
    
    const dayStr = String(day).padStart(2, '0');
    const monthStr = String(month).padStart(2, '0');
    const yearStr = String(year);
    const dateStr = `${dayStr}.${monthStr}.${yearStr}`;
    
    let result = "";

    for (let row = 0; row < 5; row++) {
        let line = "";
        for (let char of dateStr) {
            line += digits[char][row] + "  ";
        }
        result += line + "\n";
    }
    return result;
}

function analyzeDate() {
    const inputVal = document.getElementById('birthDateInput').value;
    if (!inputVal) {
        alert("Пожалуйста, выберите дату!");
        return;
    }
    
    const birthDate = new Date(inputVal);
    const day = birthDate.getDate();
    const month = birthDate.getMonth() + 1;
    const year = birthDate.getFullYear();
    
    const dayOfWeek = getDayOfWeek(birthDate);
    const leap = isLeapYear(year);
    const age = calculateAge(birthDate);
    const digitalDisplay = generateDigitalDate(day, month, year);
    
    const outputDiv = document.getElementById('output');
    outputDiv.style.display = "block";
    outputDiv.innerText = `День недели: ${dayOfWeek}\n` +
                          `Високосный год: ${leap}\n` +
                          `Возраст: ${age} лет\n\n` +
                          `Электронное табло:\n${digitalDisplay}`;
}