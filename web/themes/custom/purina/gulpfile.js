(function () {
  'use strict';
  
  var gulp = require('gulp'),
    sass = require('gulp-sass')(require('sass')),
    sourcemaps = require('gulp-sourcemaps'),
    sassGlob = require('gulp-sass-glob'),
    concat = require('gulp-concat'),
    jsFilesPath = [
      './components/**/*.js'
    ],
    cssFilesPath = [
      './components/styles.scss'
    ],
    fontPath = [
      './components/nestlefont/*.ttf'
    ]; 

  gulp.task('sass', function () {
    return gulp
      .src(cssFilesPath)
      .pipe(sassGlob())
      .pipe(sass({
        outputStyle: 'compressed'
      }).on('error', sass.logError))
      .pipe(concat('style.css'))
      .pipe(gulp.dest('./dist/css', { sourcemaps: '.' }));
  });

  gulp.task('script', function () {
    return gulp.src(jsFilesPath)
      .pipe(concat('script.js'))
      .pipe(gulp.dest('./dist/js/'));
  });

  gulp.task('fonts', function () {
    return gulp.src(fontPath)
      .pipe(gulp.dest('./dist/fonts/'));
  });

  gulp.task('watch', gulp.series('sass', 'script', 'fonts', function () {
    gulp.watch('./components/**/*.scss', gulp.series('sass'));
    gulp.watch(jsFilesPath, gulp.series('script'));
    gulp.watch(fontPath, gulp.series('fonts'));
  }));

  // ✅ FIX: Add default INSIDE function
  gulp.task('default', gulp.series('sass', 'script', 'fonts'));

})();