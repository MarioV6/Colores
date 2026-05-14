import {useState} from 'react';
import './../styles/ContrastChecker.scss';

const ContrastChecker: React.FC = () => {
    const [bgColor, setbgColor1] = useState<string>('#ffffff');
 
    return (
        <section className='contrast-checker'>
            <h3>Prueba de contraste</h3>
            <input
                type="color"
                value={bgColor}
                onChange={(e) => setbgColor1(e.target.value)}
                 
            />
            <div className="preview-box" style={{backgroundColor: bgColor}}>
                <p style={{color: '#000000'}}>Texto de prueba</p>
                <p style={{color: '#ffffff'}}>Texto de prueba</p>
            
            </div>
        </section>
    );

}

export default ContrastChecker;