
import { useState } from 'react';

export default function App() {

    // Les variables de notre bonhomme
    const [couleur, changerCouleur] = useState('blue');
    const [danse, changerDanse] = useState(false);
    const [baguette, changerBaguette] = useState(false);
    const [magie, changerMagie] = useState(false);
    const [visible, changerVisible] = useState(true);
    return (
        <div style={{ textAlign: 'center', padding: 30 }}>

            <h1>Mon bonhomme: Milann fait par MLT</h1>

            {/* Animation de la danse */}
            <style>{`
        @keyframes danser {
          from { transform: rotate(-15deg) translateY(0); }
          to { transform: rotate(15deg) translateY(-15px); }
        }
      `}</style>
            {/* Dessin du bonhomme */}
            <svg width="800" height="480" viewBox="0 0 400 240"
                style={{
                    visibility: visible ? 'visible' : 'hidden',
                    animation: danse
                        ? 'danser 0.4s infinite alternate'
                        : 'none'
                }}>
<g transform="scale(2, 1)"></g>
{/* Le ciel */}
<rect x="0" y="0" width="200" height="240"
      fill="skyblue" />

{/* Le château */}
<rect x="40" y="60" width="120" height="140"
      fill="lightgray" />

{/* Les tours */}
<rect x="10" y="40" width="40" height="160"
      fill="gray" />

<rect x="150" y="40" width="40" height="160"
      fill="gray" />

{/* Les toits */}
<polygon points="5,40 30,5 55,40"
         fill="purple" />

<polygon points="145,40 170,5 195,40"
         fill="purple" />

{/* Les fenêtres */}
<rect x="22" y="70" width="16" height="25"
      fill="gold" />

<rect x="162" y="70" width="16" height="25"
      fill="gold" />

{/* La porte */}
<rect x="80" y="145" width="40" height="55"
      fill="brown" />

{/* Le gazon */}
<rect x="0" y="200" width="200" height="40"
      fill="green" />
                <g stroke={couleur}
                    strokeWidth="6"
                    strokeLinecap="round"
                    fill="none">

                    {/* Les yeux */}
                    {/* Les yeux */}
                    <circle cx="90" cy="35" r="3" fill="black" />
                    <circle cx="110" cy="35" r="3" fill="black" />
                    {/* La bouche */}
                    <path d="M 88 48 Q 100 62 112 48"
                        stroke="black"
                        strokeWidth="3"
                        fill="none" />

                    {/* Le chapeau */}
                    <rect x="80" y="0" width="40" height="20"
                        fill="black" stroke="none" />

                    {/* Le bord du chapeau */}
                    <rect x="65" y="18" width="70" height="7"
                        fill="black" stroke="none" />
                    {/* La tête */}
                    <circle cx="100" cy="40" r="25" />
                    {/* La tête */}
                    <circle cx="100" cy="40" r="25" />

                    {/* Les cheveux vert fluorescent */}
                    <path d="M 77 28 Q 65 40 75 52"
                        stroke="lime" strokeWidth="7" />

                    <path d="M 123 28 Q 135 40 125 52"
                        stroke="lime" strokeWidth="7" />


                    {/* La baguette magique */}
                    {baguette && (
                        <g>
                            <line x1="150" y1="115" x2="180" y2="75"
                                stroke="brown" strokeWidth="5" />

                            <text x="180" y="80" fontSize="25"
                                fill="gold" stroke="none"
                                textAnchor="middle">
                                ★
                            </text>
                        </g>
                    )}
                    {/* Le corps */}
                    <line x1="100" y1="65" x2="100" y2="140" />

                    {/* Les bras */}
                    <line x1="100" y1="85" x2="50" y2="115" />
                    <line x1="100" y1="85" x2="150" y2="115" />

                    {/* Les jambes */}
                    <line x1="100" y1="140" x2="60" y2="205" />
                    <line x1="100" y1="140" x2="140" y2="205" />
                    {/* Les étoiles magiques */}
                    {baguette && magie && (
                        <g fontSize="18" stroke="none">

                            <text x="180" y="65" fill="gold">
                                ★
                                <animate attributeName="y"
                                    from="65" to="5"
                                    dur="1s" repeatCount="indefinite" />
                            </text>

                            <text x="160" y="65" fill="purple">
                                ★
                                <animate attributeName="y"
                                    from="65" to="10"
                                    dur="1.5s" repeatCount="indefinite" />
                            </text>

                            <text x="140" y="65" fill="orange">
                                ★
                                <animate attributeName="y"
                                    from="65" to="0"
                                    dur="2s" repeatCount="indefinite" />
                            </text>

                        </g>
                    )}
                </g>
            </svg>

            {/* Les boutons de couleur */}
            <div>
                <button onClick={() => changerCouleur('red')}>
                    Rouge
                </button>

                <button onClick={() => changerCouleur('blue')}>
                    Bleu
                </button>

                <button onClick={() => changerCouleur('yellow')}>
                    Jaune
                </button>

                <button onClick={() => changerCouleur('purple')}>
                    Mauve
                </button>
                <button onClick={() => changerCouleur('orange')}>
                    Orange
                </button>
            </div>



            {/* Le bouton pour danser */}
            <p>
                <button onClick={() => changerDanse(!danse)}>
                    {danse ? 'Arrêter' : 'Danser'}
                </button>
            </p>
            <button onClick={() => changerBaguette(!baguette)}>
                {baguette ? 'Cacher la baguette' : 'Baguette magique'}
            </button>
            <button onClick={() => changerMagie(!magie)}>
                {magie ? 'Arrêter la magie' : 'Lancer un sort'}
            </button>
            <button onClick={() => changerVisible(!visible)}>
                {visible ? 'Disparaître' : 'Apparaître'}
            </button>
        </div>
    );
}
