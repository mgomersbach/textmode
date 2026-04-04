---
title: "Components"
---

## Buttons

<a class="btn" href="#">Default</a>
<a class="btn btn-primary" href="#">Primary</a>
<a class="btn btn-success" href="#">Success</a>
<a class="btn btn-warning" href="#">Warning</a>
<a class="btn btn-danger" href="#">Danger</a>
<a class="btn btn-info" href="#">Info</a>
<a class="btn btn-inverse" href="#">Inverse</a>

## Alerts

<div class="alert"><button class="close">&times;</button>This is a dismissible alert (with JS, click X to dismiss).</div>
<div class="alert alert-success">This is a success alert.</div>
<div class="alert alert-error">This is an error/danger alert.</div>

## Labels and Badges

<span class="label">Default</span>
<span class="label label-success">Success</span>
<span class="label label-warning">Warning</span>
<span class="label label-important">Important</span>
<span class="label label-info">Info</span>
<span class="label label-inverse">Inverse</span>

## DOS Window

<div class="dos-window">
  <div class="dos-window-header">Window Title</div>
  <div class="dos-window-body">
    <p>This is a DOS-style window with a title bar and drop shadow.</p>
  </div>
</div>

## Well

<div class="well">
  This is a well - a simple container with a black background.
</div>

## Hero Unit

<div class="hero">
  <h1>BLINKING HEADLINE</h1>
  <p>The hero unit has a double border, cyan background, and the h1 blinks.</p>
</div>

## Progress Bars

<div class="progress"><div class="bar" style="width: 60%"></div></div>
<div class="progress progress-success"><div class="bar" style="width: 40%"></div></div>
<div class="progress progress-danger"><div class="bar" style="width: 80%"></div></div>

## Breadcrumb

<nav class="breadcrumb">
  <a href="#">Home</a>
  <a href="#">Section</a>
  <span class="active">Current Page</span>
</nav>

## Table

<table class="table table-bordered">
  <thead>
    <tr><th>Command</th><th>Description</th></tr>
  </thead>
  <tbody>
    <tr><td>DIR</td><td>List directory contents</td></tr>
    <tr><td>COPY</td><td>Copy files</td></tr>
    <tr><td>DEL</td><td>Delete files</td></tr>
    <tr><td>FORMAT</td><td>Format a disk</td></tr>
  </tbody>
</table>

## Dropdown (CSS-only)

<details class="dropdown">
  <summary class="btn">File Menu</summary>
  <div class="dropdown-menu">
    <a href="#">New</a>
    <a href="#">Open</a>
    <a href="#">Save</a>
    <hr class="divider">
    <a href="#">Exit</a>
  </div>
</details>

## Button Group

<div class="btn-group">
  <a class="btn" href="#">Left</a>
  <a class="btn" href="#">Middle</a>
  <a class="btn" href="#">Right</a>
</div>

## Accordion (CSS-only)

<div class="accordion">
  <details>
    <summary>Section 1</summary>
    <div class="accordion-body">Content for section 1.</div>
  </details>
  <details>
    <summary>Section 2</summary>
    <div class="accordion-body">Content for section 2.</div>
  </details>
  <details>
    <summary>Section 3</summary>
    <div class="accordion-body">Content for section 3.</div>
  </details>
</div>

## Pager

<nav class="pager">
  <a class="pager-prev" href="#">&larr; Previous</a>
  <a class="pager-next" href="#">Next &rarr;</a>
</nav>

## Tooltip (CSS-only)

<p>Hover over <span data-tooltip="This is a tooltip!">this text</span> to see a tooltip.</p>

## Media Object

<div class="media">
  <div class="media-object" style="width: 64px; height: 40px; background: #555; text-align: center; line-height: 40px;">IMG</div>
  <div class="media-body">
    <h4 class="media-heading">Media heading</h4>
    This is the media body text, aligned next to the media object.
  </div>
</div>

## Thumbnails

<ul class="thumbnails">
  <li><div class="thumbnail" style="width: 120px; height: 80px; background: #00aaaa; text-align: center; line-height: 80px;">Thumb 1</div></li>
  <li><div class="thumbnail" style="width: 120px; height: 80px; background: #00aa00; text-align: center; line-height: 80px;">Thumb 2</div></li>
  <li><div class="thumbnail" style="width: 120px; height: 80px; background: #aa0000; text-align: center; line-height: 80px;">Thumb 3</div></li>
</ul>

## Form Controls

<form>
  <fieldset>
    <legend>User Information</legend>
    <div class="control-group">
      <label>Username</label>
      <div class="controls"><input type="text" placeholder="Enter username"></div>
    </div>
    <div class="control-group">
      <label>Password</label>
      <div class="controls"><input type="password"></div>
    </div>
    <div class="control-group">
      <label>Message</label>
      <div class="controls"><textarea rows="3"></textarea></div>
    </div>
    <div class="control-group">
      <label class="dos-checkbox"><input type="checkbox" checked><span></span> Remember me</label>
    </div>
    <div class="control-group">
      <label class="dos-radio"><input type="radio" name="opt" checked><span></span> Option A</label>
      <label class="dos-radio"><input type="radio" name="opt"><span></span> Option B</label>
    </div>
    <div class="control-group">
      <button class="btn btn-primary" type="button">Submit</button>
    </div>
  </fieldset>
</form>

## Modal (CSS-only via :target)

<a class="btn" href="#demo-modal">Open Modal</a>

<div class="modal" id="demo-modal">
  <div class="modal-header">Modal Title</div>
  <div class="modal-body">
    <p>This modal is opened via :target - no JavaScript needed.</p>
  </div>
  <div class="modal-footer">
    <a class="btn modal-close" href="#!">Close</a>
  </div>
</div>
<a href="#!" class="modal-overlay"></a>
