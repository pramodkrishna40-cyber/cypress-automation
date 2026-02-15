class signup{
    sturl="https://standout.infuture.ai/in";
    threedots='[aria-label="Open navigation menu"]';
    freebutton='[class="h-full flex flex-col items-start p-6 space-y-6"] .inline-flex.items-center';
    signuplink="a[class='text-orange-600 hover:text-orange-700 hover:underline']";
    firstname="input[placeholder='First Name']";
    lastname="input[placeholder='Last Name']";
    email="input[placeholder='Email address']";
    password="input[placeholder='Password']";
    checkbox="#agree";
    signupbtn='form[class="mt-8 space-y-6"]>div:nth-child(2)';
confirm='[class="text-sm font-semibold"]';
enterurl(){
    cy.visit(this.sturl);
}
enterthreedots(){
    cy.get(this.threedots).click();
}
enterfreebutton(){
    cy.get(this.freebutton).click();
}
entersignuplink(){
    cy.get(this.signuplink).click();
}
enterfirstname(firstname){
    cy.get(this.firstname).type(firstname);
}
enterlastname(lastname){
    cy.get(this.lastname).type(lastname)
}
enteremail(email)
{
    cy.get(this.email).type(email);
}
enterpassword(password){
    cy.get(this.password).type(password);
}
clickcheckbox(){
    cy.get(this.checkbox).click();
}
clicksignup(){
    cy.get(this.signupbtn).should('be.visible').click();
}
checkconfirmmsg(){
    cy.get(this.confirm).should('have.text','Confirmation Email Sent!');
}
}
export default signup;