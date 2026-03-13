import { useState } from 'react'

import './App.css'
import SimpleForm from './Components/FormConcept/SimpleForm/SimpleForm'
import FormAction from './Components/FormConcept/FormAction/FormAction'
import ControlledField from './Components/FormConcept/ControlledField/ControlledField'
import UnControlled from './Components/FormConcept/Uncontrolled/UnControlled'
import HookForm from './Components/FormConcept/HookForm/HookForm'
import ProductManagement from './Components/ProductManagement/ProductManagement'
import FamilyTree from './Components/FamilyTree/FamilyTree'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section >
        
        {/* <SimpleForm></SimpleForm>
         */}
        {/* <FormAction></FormAction> */}
        {/* <ControlledField></ControlledField> */}
        {/* <UnControlled></UnControlled> */}
        {/* <HookForm></HookForm> */}
       
        {/* <ProductManagement></ProductManagement> */}

        <FamilyTree></FamilyTree>

      </section>

      

     

      
      
    </>
  )
}

export default App
