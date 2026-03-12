import React from 'react';

const Radio = () => {
  return (
    <div class="form-check">
        <input 
        class="form-check-input" 
        type="radio" 
        name="radioDefault" 
        id="radioDefault1"/>
    <label class="form-check-label" for="radioDefault1">
        Default radio
    </label>
    </div>
  )
}

export default Radio;