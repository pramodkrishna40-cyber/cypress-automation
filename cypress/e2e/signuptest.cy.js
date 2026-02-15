
import signup from "../pomfile/signup";
describe("signup for standout app",()=>{
    const account=new signup();
    beforeEach("standout home page",()=>{
        account.enterurl();
        account.enterthreedots();
        account.enterfreebutton();
    })
    it("create standout account",()=>{
        account.entersignuplink();
        
        account.enterfirstname('test');
        account.enterlastname('demo');
        account.enteremail("gomov19555@newtrea.com");
        account.enterpassword("Mpk@1245");
        account.clickcheckbox();
        account.clicksignup();
        account.checkconfirmmsg();
    })
})