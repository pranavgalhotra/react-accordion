import React, { useState } from "react";
import accordionData from "./data";
import "./style.css";

function Index() {
    const [selected, setSelected] = useState(null);

    function showAnswer(getCurrentId) {
        setSelected(
            selected === getCurrentId ? null : getCurrentId
        );
    }

    return (
        <div>
            {accordionData.map((item) => (
                <div className="items" key={item.id}>
                    
                    <div
                        className="title"
                        onClick={() => showAnswer(item.id)}
                    >
                        <h3>{item.question}</h3>

                        <span>
                            {selected === item.id ? "-" : "+"}
                        </span>
                    </div>

                    {selected === item.id && (
                        <div className="answer">
                            {item.answer}
                        </div>
                    )}

                </div>
            ))}
        </div>
    );
}

export default Index;