import React from 'react'

const Boton = ({titulo, accion}) => {
    return (
        <button 
        className='estiloBoton'
        onClick={accion}>
            {titulo}
        </button>
    )
}

export default Boton