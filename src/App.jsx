import { useState } from 'react'

import { Section  } from './Components/Section/'

import { ImageFinder } from './Components/ImageFinder'


import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <main id="center">

          {/* <Section title={'Boo'} children = {null}/> */}

          <Section>
              <ImageFinder />
          </Section>

      </main>

    </>
  )
}

export default App
