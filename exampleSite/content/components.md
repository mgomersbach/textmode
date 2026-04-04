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

{{< alert dismiss="true" >}}This is a dismissible alert (with JS, click X to dismiss).{{< /alert >}}
{{< alert type="success" >}}This is a success alert.{{< /alert >}}
{{< alert type="error" >}}This is an error/danger alert.{{< /alert >}}

## Labels and Badges

<span class="label">Default</span>
<span class="label label-success">Success</span>
<span class="label label-warning">Warning</span>
<span class="label label-important">Important</span>
<span class="label label-info">Info</span>
<span class="label label-inverse">Inverse</span>

## DOS Window

{{< dos-window title="Window Title" >}}
This is a DOS-style window with a title bar and drop shadow.
{{< /dos-window >}}

## Collapsible Window

{{< dos-window title="COLLAPSIBLE.TXT" collapse="true" >}}
Click the arrow in the top-right corner of the title bar to collapse this window. Click again to expand it. Just like Turbo Pascal.
{{< /dos-window >}}

## Well

{{< well >}}
This is a well - a simple container with a black background.
{{< /well >}}

## Hero Unit

{{< hero title="BLINKING HEADLINE" >}}
The hero unit has a double border, cyan background, and the h1 blinks.
{{< /hero >}}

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

| Command | Description |
|---|---|
| DIR | List directory contents |
| COPY | Copy files |
| DEL | Delete files |
| FORMAT | Format a disk |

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

Hover over <span data-tooltip="This is a tooltip!">this text</span> to see a tooltip.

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
