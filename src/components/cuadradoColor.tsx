import React from 'react';

interface Color {
    val: string;
}

interface Props {
    colors: Color[];
}

const cuadradoColor: React.FC<Props> = ({ colors }) => {
    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr', 
            gridTemplateRows: '1fr 1fr',   
            width: '200px',                
            height: '200px',

        }}>
            {colors.map((color, index) => (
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

export default cuadradoColor;