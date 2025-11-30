import React, { useState } from 'react'
import Button from './Button'
import './ButtonDemo.css'

const ButtonDemo = () => {
  const [clickCount, setClickCount] = useState(0)

  const handleClick = () => {
    setClickCount(prev => prev + 1)
  }

  return (
    <div className="button-demo">
      <h2>Reusable Button Component Demo</h2>
      
      <section className="demo-section">
        <h3>Variants</h3>
        <div className="button-group">
          <Button variant="primary" text="Primary" onClick={handleClick} />
          <Button variant="secondary" text="Secondary" onClick={handleClick} />
          <Button variant="outline" text="Outline" onClick={handleClick} />
          <Button variant="ghost" text="Ghost" onClick={handleClick} />
          <Button variant="danger" text="Danger" onClick={handleClick} />
        </div>
      </section>

      <section className="demo-section">
        <h3>Sizes</h3>
        <div className="button-group">
          <Button size="small" variant="primary" text="Small" onClick={handleClick} />
          <Button size="medium" variant="primary" text="Medium" onClick={handleClick} />
          <Button size="large" variant="primary" text="Large" onClick={handleClick} />
        </div>
      </section>

      <section className="demo-section">
        <h3>With Icons</h3>
        <div className="button-group">
          <Button 
            variant="primary" 
            text="Save" 
            icon="💾" 
            iconPosition="left"
            onClick={handleClick}
          />
          <Button 
            variant="secondary" 
            text="Download" 
            icon="⬇️" 
            iconPosition="left"
            onClick={handleClick}
          />
          <Button 
            variant="outline" 
            text="Next" 
            icon="→" 
            iconPosition="right"
            onClick={handleClick}
          />
          <Button 
            variant="ghost" 
            text="Delete" 
            icon="🗑️" 
            iconPosition="left"
            onClick={handleClick}
          />
        </div>
      </section>

      <section className="demo-section">
        <h3>Icon Only</h3>
        <div className="button-group">
          <Button variant="primary" icon="➕" onClick={handleClick} />
          <Button variant="secondary" icon="✏️" onClick={handleClick} />
          <Button variant="outline" icon="⭐" onClick={handleClick} />
          <Button variant="ghost" icon="❤️" onClick={handleClick} />
        </div>
      </section>

      <section className="demo-section">
        <h3>Disabled State</h3>
        <div className="button-group">
          <Button variant="primary" text="Disabled Primary" disabled onClick={handleClick} />
          <Button variant="secondary" text="Disabled Secondary" disabled onClick={handleClick} />
          <Button variant="outline" text="Disabled Outline" disabled onClick={handleClick} />
          <Button variant="ghost" text="Disabled Ghost" disabled onClick={handleClick} />
          <Button variant="danger" text="Disabled Danger" disabled onClick={handleClick} />
        </div>
      </section>

      <section className="demo-section">
        <h3>With Icons (Disabled)</h3>
        <div className="button-group">
          <Button 
            variant="primary" 
            text="Save" 
            icon="💾" 
            disabled
            onClick={handleClick}
          />
          <Button 
            variant="outline" 
            text="Download" 
            icon="⬇️" 
            disabled
            onClick={handleClick}
          />
        </div>
      </section>

      <section className="demo-section">
        <h3>Interactive States</h3>
        <p className="demo-note">Hover and click the buttons below to see the state changes</p>
        <div className="button-group">
          <Button variant="primary" text="Hover Me" onClick={handleClick} />
          <Button variant="outline" text="Click Me" onClick={handleClick} />
          <Button variant="danger" text="Active State" onClick={handleClick} />
        </div>
      </section>

      <section className="demo-section">
        <h3>Click Counter</h3>
        <p>Buttons clicked: <strong>{clickCount}</strong></p>
        <div className="button-group">
          <Button 
            variant="primary" 
            text="Increment" 
            icon="➕" 
            onClick={handleClick}
          />
          <Button 
            variant="secondary" 
            text="Reset" 
            icon="🔄" 
            onClick={() => setClickCount(0)}
          />
        </div>
      </section>

      <section className="demo-section">
        <h3>Using Children Instead of Text Prop</h3>
        <div className="button-group">
          <Button variant="primary" onClick={handleClick}>
            Button with Children
          </Button>
          <Button variant="outline" icon="⭐" onClick={handleClick}>
            With Icon and Children
          </Button>
        </div>
      </section>
    </div>
  )
}

export default ButtonDemo

