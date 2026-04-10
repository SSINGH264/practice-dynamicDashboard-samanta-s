const PremiumMessage = ({isUserPremium}) => {
return (
<h2 className="premium">
      {isUserPremium
        ? "Thank you for being a premium member!"
        : "Upgrade to premium to enjoy exclusive features!"}
 </h2>
);
};

export default PremiumMessage;

const Greeting = ({name}) => {
  return <h1 className="greeting">Greetings and salutations, {name}!</h1>;
};