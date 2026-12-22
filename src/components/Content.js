import React from "react";

// кольори такі самі, як у ЛР-4
const COLORS = {
    eighth: [
        { backgroundColor: "#0f766e", color: "#ffffff" },
        { backgroundColor: "#fde68a", color: "#111827" }
    ],
    ninth: [
        { backgroundColor: "#7c2d12", color: "#fef3c7" },
        { backgroundColor: "#dbeafe", color: "#1e3a8a" }
    ]
};

class Content extends React.Component {
    constructor(props) {
        super(props);
        // скільки разів клікнули на 8-й і 9-й елемент
        this.state = { eighth: 0, ninth: 0 };
    }

    handleClick(name) {
        this.setState((prev) => ({ [name]: prev[name] + 1 }));
    }

    getStyle(name) {
        const clicks = this.state[name];
        if (clicks === 0) {
            return undefined;
        }
        return COLORS[name][(clicks - 1) % 2];
    }

    render() {
        return (
            <main>
                <p>Дата і місце народження: м. Київ, Україна, 11.01.2007.</p>
                <p>
                    Освіта: НТУУ «КПІ ім. Ігоря Сікорського», факультет інформатики
                    та обчислювальної техніки, група ІС-44.
                </p>

                <p>Хобі:</p>
                <ul>
                    <li>Бокс</li>
                    <li>Гітара</li>
                    <li>Міксологія</li>
                    <li>Готування</li>
                </ul>

                <p>Улюблені фільми:</p>
                <ol>
                    <li
                        className="clickable"
                        style={this.getStyle("eighth")}
                        onClick={() => this.handleClick("eighth")}
                    >
                        «Початок» (Inception), 2010
                    </li>
                    <li
                        className="clickable"
                        style={this.getStyle("ninth")}
                        onClick={() => this.handleClick("ninth")}
                    >
                        «1+1» (Intouchables), 2011
                    </li>
                    <li>«Джанго вільний», 2012</li>
                </ol>

                <p>
                    Прага (чеськ. Praha) — столиця та найбільше місто Чеської Республіки,
                    розташоване на берегах Влтави в історичній області Богемія. Місто
                    приваблює поєднанням старовинної архітектури, мостів та затишних вуличок.
                </p>
            </main>
        );
    }
}

export default Content;
