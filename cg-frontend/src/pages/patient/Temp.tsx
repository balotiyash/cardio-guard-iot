import React from 'react'

const Temp = () => {
    const btnStyle: React.CSSProperties = {
        padding: '10px 20px',
        margin: '10px',
        fontSize: '16px',
        backgroundColor: 'lightgray',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        width: '90%',
        height: '200px',
    }

    const handleClick = async (status: string) => {
        await fetch(`http://localhost:3000/set/${status}`);
    }

    return (
        <div>
            <button style={btnStyle} onClick={() => handleClick('Healthy')}>Healthy</button>
            <br />
            <button style={btnStyle} onClick={() => handleClick('Unhealthy')}>Unhealthy</button>
            <br />
            <button style={btnStyle} onClick={() => handleClick('Loading...')}>Loading...</button>
        </div>
    )
}

export default Temp