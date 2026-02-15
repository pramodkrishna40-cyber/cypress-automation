class Login
{
    sturl="https://standout.infuture.ai/in";
     threedots='[aria-label="Open navigation menu"]';
    freebutton='[class="h-full flex flex-col items-start p-6 space-y-6"] .inline-flex.items-center';
    loginemail="input[placeholder='Enter your email']";
    loginpsw="input[placeholder='Enter your password']";
    loginbtn="button[type='submit']";
    logo='[class=" flex items-center space-x-4"]>a';
    dots1='[class="ml-auto flex items-center gap-1"] button[class="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent h-10 w-10 text-foreground hover:text-brand-orange"]';
    profile1='[class="py-1"]';
    logout1='[class="relative flex select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer"]';
enterurl(){
    cy.visit(this.sturl);
}
enterthreedots(){
    cy.get(this.threedots).click();
}
enterfreebutton(){
    cy.get(this.freebutton).click();
}
enterloginemail(email){
    cy.get(this.loginemail).type(email);
}
enterloginpsw(password){
    cy.get(this.loginpsw).type(password);
}
enterloginbtn(){
    cy.get(this.loginbtn).click();
}
showlogo(){
    cy.get(this.logo,{timeout:5000}).should('be.visible').contains('StandOut');
}
clickdots1(){
    cy.get(this.dots1).click();
}
clickprofile1(){
    cy.get(this.profile1,{timeout:15000}).should('be.visible').click();
}
logoutclose(){
    cy.get(this.logout1).should('be.visible').click();
}
}
export default Login;