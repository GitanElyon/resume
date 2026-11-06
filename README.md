# Overview

This repo holds my resume, CV and other professional doucments.

I plan to continously update these as my carreer progresses. 

You can view the live version here: [gitanelyon.github.io/resume](https://GitanElyon.github.io/resume).

This would allow anyone to access my resume online with real time updates.

# Why

For the longest time, I've been using google drawings to create my resumes.

Dispite being extremly niche, and somewhat limiting, it gave me good foundation I need to create a very basic resume, but recently, as I make more and more changes to my resume, its getting increasely difficult to manage.

To solve this, I switched to creating my resumes in HTML, which offer a bunch of benefits:
- Version control: I can see and even rollback to previous versions.
- Creative freedom: Canva, Figma, Google, etc, are a little limiting, but this gives me the creative freedom I want as a developer.
- Internet accessible: Anyone can now see my resume online and see what I have been up to recently.

# Usage

Simply visit the page where this is being hosted.

You can either view it in your browser or save it to your computer as a PDF.

Because it is an HTML page, I will be able to customize the CSS rules change how the PDF renders the HTML.

# Screen vs Print styling

`index.html` uses one HTML file with two stylesheets:

- `style.css` (`media="screen"`) - the styled two-column version you see in the browser.
- `print.css` (`media="print"`) - a minimal black-on-white single-column version for printing and PDF download. It linearizes the same HTML (header, contact, summary, experience, projects, skills, education, publications), so it stays ATS-friendly and fits US Letter.

The download button calls `window.print()`, so Save as PDF automatically uses `print.css`. No separate HTML to maintain.

# Building

`index.html` is generated from `resume.toml`:

```bash
./build.sh
```

Edit `resume.toml`, then run `./build.sh` to regenerate the page. Do not edit `index.html` directly - changes will be overwritten.

# ॐ (OM.md)

An Om, in Hinduism, is the most sacred spirital symbol. It represents the essense of the ultimate reality, Brahman, which is the source and foundation for all of existance.

Essentially, it is the concept of **all-encompassing**.

OM.md aims to be an encyclopedia of everything I have ever done in my life (professionally speaking).

It will contain all my:
- Projects 
- Hobbies 
- Education 
- Work Expirence
- And other signifiant milestones

This is also a nod to my obsidian zettlecasten, which is also called "*OM*".

# Contributing

This is a personal project, but I welcome feedback and suggestions via issues or discussions.

# License

MIT - Feel free to fork or adapt this for your own use. (with credit!)
