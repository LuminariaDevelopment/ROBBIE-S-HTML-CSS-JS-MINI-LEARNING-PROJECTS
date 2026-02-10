var age, choice;
document.write("<h2> Applicants </h2>");
document.write("<p> 1. Eden <br> 2. Pritee <br> 3. Both are not selected</p>"); 
age = prompt("Enter the age-");
if (age >=20)
{
    document.write("Congratulations, you are eligible for voting");
    choice= prompt("Select the participants 1 or 2")
    if (choice==1)
    {
        document.write("<br>" + "You have voted for Eden");
    }
    else if (choice == 2) 
    {
        document.write("<br>" + "You have voted for Pritee");
    }
    else{
        document.write("<br>" + "You have not selected any one");
    }
}

else{
document.write("<br>"+"Sorry! you are not eligible for voting");
}
