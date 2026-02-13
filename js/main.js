var juego = new Phaser.Game(1280, 720, Phaser.CANVAS, 'canvas');
var fondo, music, text;
var personaje_1,personaje_2,personaje_3,personaje_4;
var boton1, boton2;


var PrimerEdo = {

    preload: function () {
                        // key
        // juego.load.image('fondo', 'img/yamaha_r6.jpg');
        juego.load.audio('roluki', 'audio/rolita.mp3');
        juego.load.spritesheet('monito', 'img/personaje3.png',130,144);
        
        juego.load.image('fondo', 'img/fondo..png');
        juego.load.spritesheet('btn1', 'img/botones.png',193,71);
        
    },

    create: function () {
        
        //                         pos pos
        //                           x  y   w     h     key
        fondo = juego.add.tileSprite(0, 0, 1280, 720, 'fondo');

        music = juego.add.audio('roluki');
                    //    key  inicio  termina vol  lopp
        music.addMarker('Intro',  0,     37,    1,  true);
        music.play('Intro');

        text = juego.add.text(0,0,"Ocampo", {font:"bold 32px Arial", fill:"green", boundsAlignH:"center",boundsAlignv:"middle"});
        text.setTextBounds(90,50,100,100);
        text = juego.add.text(0,0,"Castillo", {font:"bold 32px Arial", fill:"yellow", boundsAlignH:"center",boundsAlignv:"middle"});
        text.setTextBounds(610,50,100,100);
        text = juego.add.text(0,0,"Eduardo", {font:"bold 32px Arial", fill:"blue", boundsAlignH:"center",boundsAlignv:"middle"});
        text.setTextBounds(1100,50,100,100);
        
        text = juego.add.text(0,0,"Lalo", {font:"bold 32px Arial", fill:"pink", boundsAlignH:"center",boundsAlignv:"middle"});
        text.setTextBounds(90,340,100,100);
        text = juego.add.text(0,0,"Juan", {font:"bold 32px Arial", fill:"red", boundsAlignH:"center",boundsAlignv:"middle"});
        text.setTextBounds(610,340,100,100);
        text = juego.add.text(0,0,"Duque", {font:"bold 32px Arial", fill:"blak", boundsAlignH:"center",boundsAlignv:"middle"});
        text.setTextBounds(1100,340,100,100);

        text = juego.add.text(0,0,"Hola", {font:"bold 32px Arial", fill:"orange", boundsAlignH:"center",boundsAlignv:"middle"});
        text.setTextBounds(90,640,100,100);
        text = juego.add.text(0,0,"Buenos", {font:"bold 32px Arial", fill:"gray", boundsAlignH:"center",boundsAlignv:"middle"});
        text.setTextBounds(610,640,100,100);
        text = juego.add.text(0,0,"Dias", {font:"bold 32px Arial", fill:"brown", boundsAlignH:"center",boundsAlignv:"middle"});
        text.setTextBounds(1100,640,100,100);
        
        
        personaje_1 =juego.add.sprite(20,20, 'monito');
        personaje_1.animations.add('abajo', [0,1],12,true);
        personaje_1.animations.play('abajo');
        personaje_2 =juego.add.sprite(20,520, 'monito');
        personaje_2.animations.add('derecha', [0],1,true);
        personaje_2.animations.play('derecha');
        personaje_3 =juego.add.sprite(1110,620, 'monito');
        personaje_3.animations.add('arriba', [0,1],12,true);
        personaje_3.animations.play('arriba');
        personaje_4 = juego.add.sprite(1190,20, 'monito');
        personaje_4.animations.add('izquierda', [0,1],1,true);
        personaje_4.animations.play('izquierda');

        personaje_1.scale.set(1.3);
        personaje_2.scale.set(1.3);
        personaje_3.scale.set(1.3);
        personaje_4.scale.set(1.3);



        juego.add.button(530,340,'btn1',Myfuncion,this,0,1,2);
        function Myfuncion () {
            console.log("ouch!");

            juego.state.add('edodos', SegundoEdo);
            juego.state.start('edodos');
        }


boton1.anchor.set(0.5);


    },

    update: function () {
        fondo.tilePosition.x-=1;

        personaje_1.y += 3;
        personaje_2.x += 3;
        personaje_3.y -= 3;
        personaje_4.x -= 3;
        
        personaje_1.inicioY = 20;
        personaje_2.inicioX = 20;
        personaje_3.inicioY = 620;
        personaje_4.inicioX = 1190;
        
        
        // PERSONAJE 1 ↓
        if (personaje_1.y >= juego.height) {
            personaje_1.y = personaje_1.inicioY;
        }
    
        // PERSONAJE 2 →
        if (personaje_2.x >= juego.width) {
            personaje_2.x = personaje_2.inicioX;
        }
    
        // PERSONAJE 3 ↑
        if (personaje_3.y <= -personaje_3.height) {
            personaje_3.y = personaje_3.inicioY;
        }
    
        // PERSONAJE 4 ←
        if (personaje_4.x <= -personaje_4.width) {
            personaje_4.x = personaje_4.inicioX;
        }

    }
};

var SegundoEdo = {

    preload: function () {
        juego.load.image('paisaje', 'img/Paisaje - copia.png');   
        juego.load.spritesheet('btn1', 'img/Botones de juego y opciones.png',1024,341);                
    },

    create: function () {
        
        fondo = juego.add.tileSprite(0, 0, 1280, 720, 'paisaje');
        
        boton1 = juego.add.button(640,360,'btn1',Myfuncion,this,0,1,2);
        boton1.anchor.set(0.5);

        // Escala para que se vea bien
        boton1.scale.set(0.2);

        function Myfuncion () {
            console.log("Botón presionado");
        }
    },

    update: function () {
        fondo.tilePosition.x -= 1;
    }
};





juego.state.add('edouno', PrimerEdo);
juego.state.start('edouno');
