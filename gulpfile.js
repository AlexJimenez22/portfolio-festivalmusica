
import path from 'path';
import fs from 'fs';
import { glob } from 'glob';
import {src, dest, watch, series, parallel} from 'gulp' // Importamos la funciones de src y dest de gulp
import * as dartSass from 'sass' // Importamos Sass como dartSass
import gulpSass from 'gulp-sass' // Importamos gulpSass de la dependencia de gulp-sass

//Hacer la conexion de gulp y sass
const sass = gulpSass(dartSass); // creamos una variable con la funcion gulpSass
// Lo que hace es que gulpSass tenemos que pasarle como parametro el sass

import terser  from 'gulp-terser'; // Importamos para minificar el codigo de js
import sharp from 'sharp';



export function js( done ){
    src('src/js/app.js')
    .pipe(terser()) // Reduce las lineas de js
        .pipe( dest('build/js') )

    done();
}

export function css( done ){
    src('src/scss/app.scss', {sourcemaps: true}) // Mandamos el parametro de donde se escuentra el archivo scss
        //.pipe sirve para mandar a llamar funciones 
        .pipe(sass({
            outputStyle: 'compressed'  // Sirve para reducir lineas en el css, pero funciona solo con compressed
        }).on('error', sass.logError)) // Ejecuta la fucnion de sass
        //.on('error', sass.logError) sirve para que si hay un error con la funcion sass me muestre cual es
        .pipe( dest('build/css', {sourcemaps: true}) ) // Mandamos la ruta donde se guardara el build

        done();
}

export async function crop(done) {
    const inputFolder = 'src/img/gallery/full'
    const outputFolder = 'src/img/gallery/thumb';
    const width = 250;
    const height = 180;
    if (!fs.existsSync(outputFolder)) {
        fs.mkdirSync(outputFolder, { recursive: true })
    }
    const images = fs.readdirSync(inputFolder).filter(file => {
        return /\.(jpg)$/i.test(path.extname(file));
    });
    try {
        images.forEach(file => {
            const inputFile = path.join(inputFolder, file)
            const outputFile = path.join(outputFolder, file)
            sharp(inputFile) 
                .resize(width, height, {
                    position: 'centre'
                })
                .toFile(outputFile)
        });

        done()
    } catch (error) {
        console.log(error)
    }
}


export async function imagenes(done) {
    const srcDir = './src/img';
    const buildDir = './build/img';
    const images =  await glob('./src/img/**/*{jpg,png}')

    images.forEach(file => {
        const relativePath = path.relative(srcDir, path.dirname(file));
        const outputSubDir = path.join(buildDir, relativePath);
        procesarImagenes(file, outputSubDir);
    });
    done();
}

function procesarImagenes(file, outputSubDir) {
    if (!fs.existsSync(outputSubDir)) {
        fs.mkdirSync(outputSubDir, { recursive: true })
    }
    const baseName = path.basename(file, path.extname(file))
    const extName = path.extname(file)
    const outputFile = path.join(outputSubDir, `${baseName}${extName}`)
    const outputFileWebp = path.join(outputSubDir, `${baseName}.webp`)
    const outputFileAvif = path.join(outputSubDir, `${baseName}.avif`)

    const options = { quality: 80 }
    sharp(file).jpeg(options).toFile(outputFile)
    sharp(file).webp(options).toFile(outputFileWebp)
    sharp(file).avif(options).toFile(outputFileAvif)
}

export function dev(){
    watch('src/scss/**/*.scss', css);
    watch('src/js/**/*.js', js);
    // ** busca en todas las carpetas dentro de scss
    // * busca en todos los archivos con extension scss
}

export default series(crop, js, css, imagenes,dev); // dev siempre tiene que ir al final

// export function hola( done ){ // Export es para que la funcion se pueda usar fuera del archivo
//     console.log('Ejecutando funcion con Gulp.js');
//     done(); // Done es un parametro que recibe y con el indicamos cuando finaliza la ejecucion de la funcion
// }