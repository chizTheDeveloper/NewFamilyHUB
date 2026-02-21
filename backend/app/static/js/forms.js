
new Vue({

    el: '#root',

    data: {

        name: '',
        email: '',
        phone: '' ,
        city: '',
        //profession: '',
        message: '',
        badEmail: true,
        response: '',
        status_: false,
        linkedIn: '',
        volunteered:'',
        capacity:'',
        resume: 'NA',
        date_arrived: '',
        form_heading: 'CONTACT US ',
        caption :`Get in touch with us! We're here to answer your questions,<br/>
        address your concerns, and provide assistance. Feel free <br/>
        to reach us through the contract form below or connect <br/>
        with us directly via phone or email`,
        intent:'contact',

        error:'',

        

    },

    methods : {

        validateEmail: function() {

            if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(this.email)) {

                this.badEmail = false;

                } else {

                    this.badEmail = true;
                }
              }, //validateEmail

        proceed: function(){

            if(this.intent=="contact" && (this.name.length < 4 || this.badEmail == true || isNaN(this.phone) || this.message.length < 5  || this.city.length < 5)){

                this.error = "Pls check contact form for errors and retry";


            }else if(this.intent=="join-us" && (this.name.length < 4 || this.badEmail == true || isNaN(this.phone) || this.linkedIn.length < 5  || this.city.length < 5 || this.date_arrived.length < 4) ){

                this.error="Pls check form for errors and retry";

            }else if(this.intent=="volunteer" && (this.name.length < 4 || this.badEmail == true || isNaN(this.phone) || this.volunteered.length < 2  || this.city.length < 5 || this.linkedIn.length < 5)){

                this.error="Pls check volunteer form for errors and retry";

            }else{


                //alert("All cleared!");

                const data_ = { name: this.name, phone: this.phone, email:this.email, city:this.city, linkedIn:this.linkedIn, volunteered:this.volunteered, capacity:this.capacity, message:this.message, date_arrived:this.date_arrived, resume:this.resume, intent:this.intent };


                     let axiosConfig = {
                          headers: {
                             'Content-Type': 'application/x-www-form-urlencoded',
                              //'Accept': 'Token',
                              "Access-Control-Allow-Origin": "*",

                          }
                        };

                    axios({
                          method: 'post',
                          url: 'includes/mail.php',
                          headers: axiosConfig,
                          data: data_
                      }).then(function (response) {

                        console.log(response.data);

                        if(response.data.includes("submitted")){

                            this.status_ = true;

                            alert("Email sent!");

                            window.location.href = '/';

                        } 
                        
                      })
                      .catch(function (error) {
                        console.log(error);
                      });
                  }

           
        }, //proceed 

       getParameterByName: function(name, url = window.location.href){

                 name = name.replace(/[\[\]]/g, '\\$&');
            var regex = new RegExp('[?&]' + name + '(=([^&#]*)|&|#|$)'),
                results = regex.exec(url);
            if (!results) return null;
            if (!results[2]) return '';

            return decodeURIComponent(results[2].replace(/\+/g, ' '));

       }, // get params

    },

    mounted: function(){

            if(this.getParameterByName('page') == "volunteer"){

            this.form_heading = "VOLUNTEER TO JOIN US";
            this.caption = `Join us in making a difference. Your
                                    kindness and<br/> support are greatly<br/>
                                appreciated. Together, we can<br/> create a
                            brighter future.`;

            this.intent = 'volunteer';

        } else if(this.getParameterByName('page') == "join-us"){

            this.form_heading = "JOIN US";
            this.caption = `Join us in making a difference. Your
                                    kindness and<br/> support are greatly<br/>
                                appreciated. Together, we can<br/> create a
                            brighter future.`;

            this.intent = 'join-us';

        }else{
            //chill jare
        }
}

})


