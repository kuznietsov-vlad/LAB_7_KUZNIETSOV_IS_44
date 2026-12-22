import React, { useState } from "react";

const DEFAULT_WIDTH = 480;
const STEP = 80;
const MIN_WIDTH = 160;
const MAX_WIDTH = 860;

function Image() {
    const [visible, setVisible] = useState(true);
    const [width, setWidth] = useState(DEFAULT_WIDTH);

    function add() {
        if (!visible) {
            setWidth(DEFAULT_WIDTH);
            setVisible(true);
        }
    }

    function zoomIn() {
        setWidth(Math.min(MAX_WIDTH, width + STEP));
    }

    function zoomOut() {
        setWidth(Math.max(MIN_WIDTH, width - STEP));
    }

    return (
        <section className="image-block">
            {visible && (
                <a href="https://praha.eu" target="_blank" rel="noopener noreferrer">
                    <img src="img/prague.jpg" alt="Панорама Праги" style={{ width }} />
                </a>
            )}

            <div className="controls">
                <button type="button" onClick={add}>Додати</button>
                <button type="button" onClick={zoomIn} disabled={!visible}>Збільшити</button>
                <button type="button" onClick={zoomOut} disabled={!visible}>Зменшити</button>
                <button type="button" onClick={() => setVisible(false)}>Видалити</button>
            </div>
        </section>
    );
}

export default Image;
