import Login from "../pomfile/login";
describe("login for standout app",()=>{
    const lg=new Login()
 beforeEach("standout home page",()=>{
        lg.enterurl();
        lg.enterthreedots();
        lg.enterfreebutton();
    })
    it("login with valid data",()=>{
        lg.enterloginemail('gomov19555@newtrea.com');
        lg.enterloginpsw('Mpk@1245');
        lg.enterloginbtn();
        lg.showlogo();
        lg.clickdots1();
        lg.clickprofile1();
        lg.logoutclose();
    })
})