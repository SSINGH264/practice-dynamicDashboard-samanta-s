import Greeting from "./Greeting";
import PremiumMessage from "./PremiumMessage";
import TaskList from "./TaskList";

const App = () => {
  const personName = "Ethel"; // name variable
  const isPremiumUser = true
 
//setting up the greeting and logic
  return (
      <div> 
           <Greeting name ={personName}/>
           <PremiumMessage isUserPremium={isPremiumUser}/>
           <TaskList/>
         
      </div>
   );
};
export default App;