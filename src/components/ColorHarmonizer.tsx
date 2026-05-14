import React, { useState, useEffect } from 'react';
import './../styles/ColorHarmonizer.scss';
import CuadradoColor from './cuadradoColor';
import CuadradoRandom from './cuadradoRandom';

const ColorHarmonizer: React.FC = () => {
    // --- ESTADO 1: Manual (Slider) ---
    const [hue, setHue] = useState<number>(180);

    // --- ESTADO 2: Independiente (Automático) ---
    const [autoHue, setAutoHue] = useState<number>(0);

    // Función generadora de armonías (la misma para ambos)
    const getHarmonies = (h: number) => [  
        {type: 'Base', val: `hsl(${h}, 70%, 50%)`},
        {type: 'Complementary', val: `hsl(${(h + 180) % 360}, 70%, 50%)`},
        {type: 'Triada A', val: `hsl(${(h + 120) % 360}, 70%, 50%)`},
        {type: 'Triada B', val: `hsl(${(h + 240) % 360}, 70%, 50%)`},
    ];

    // Lógica para el cambio automático cada 2 segundos
    useEffect(() => {
        const interval = setInterval(() => {
            // Genera un hue aleatorio entre 0 y 360
            const randomHue = Math.floor(Math.random() * 360);
            setAutoHue(randomHue);
        }, 2000);

        return () => clearInterval(interval); // Limpieza al desmontar
    }, []);

    return (
        <section className='harmonies'>
            {/* --- SECCIÓN MANUAL --- */}
            <div className="section-manual">
                <h3>Control Manual</h3>
                <input
                    type="range"
                    min="0"
                    max="360"
                    value={hue}
                    onChange={(e) => setHue(Number(e.target.value))}        
                />
                <div style={{ marginTop: '10px' }}>Color actual: {hue}°</div>
                <CuadradoColor colors={getHarmonies(hue)}/>
            </div>

            <hr style={{ margin: '30px 0' }} />

            {/* --- SECCIÓN AUTOMÁTICA (INDEPENDIENTE) --- */}
            <div className="section-random">
                <h3>Generador Aleatorio (Cada 2s)</h3>
                <div style={{ marginBottom: '10px' }}>Hue automático: {autoHue}°</div>
                {/* Aquí usamos el estado autoHue que cambia solo */}
                <CuadradoRandom colors2={getHarmonies(autoHue)}/>
            </div>

            {/* Grid de referencia del manual */}
            <div className='grid'>
                {getHarmonies(hue).map((c) => (
                    <div 
                        key={c.type}
                        className='card'
                        style={{ backgroundColor: c.val }}
                    >
                        <span>{c.type}</span>
                    </div>  
                ))}
            </div>
        </section>
    );
}

export default ColorHarmonizer;