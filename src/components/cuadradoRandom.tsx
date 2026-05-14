import React from 'react';

interface Color {
    val: string;
}

interface Props {
    colors2: Color[];
}

const cuadradoRandom: React.FC<Props> = ({ colors2 }) => {
    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr', 
            gridTemplateRows: '1fr 1fr',   
            width: '200px',                
            height: '200px',

        }}>
            {colors2.map((color, index) => (
                <div
                    key={index}
                    style={{
                        backgroundColor: color.val,
                        width: '100%',
                        height: '100%'
                    }}
                />
            ))}
        </div>
    );
};

export default cuadradoRandom;