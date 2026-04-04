---
title: "Essential DOS Commands"
date: 2026-03-28
---

A quick reference for the commands every DOS user should know.

## File Management

```batch
DIR                     List files in current directory
DIR /W                  Wide format listing
DIR /P                  Pause after each screen
COPY file1 file2        Copy a file
MOVE file1 dir\         Move a file
DEL file                Delete a file
REN old new             Rename a file
TYPE file               Display file contents
```

## Directory Navigation

```batch
CD \                    Go to root
CD ..                   Go up one level
CD dirname              Enter directory
MD dirname              Make directory
RD dirname              Remove directory
TREE                    Show directory tree
```

## System Commands

```batch
CLS                     Clear screen
VER                     Show DOS version
MEM                     Show memory usage
CHKDSK                  Check disk
FORMAT A:               Format floppy
FDISK                   Partition hard drive
```

## Batch File Example

Here's a simple batch file that creates a menu:

```batch
@ECHO OFF
:MENU
CLS
ECHO =============================
ECHO        MAIN MENU
ECHO =============================
ECHO.
ECHO  1. Run Word Processor
ECHO  2. Run Spreadsheet
ECHO  3. Run Games
ECHO  4. Exit to DOS
ECHO.
CHOICE /C:1234 /N Choose an option:
IF ERRORLEVEL 4 GOTO END
IF ERRORLEVEL 3 GOTO GAMES
IF ERRORLEVEL 2 GOTO SPREAD
IF ERRORLEVEL 1 GOTO WORD
:WORD
WS.EXE
GOTO MENU
:SPREAD
123.EXE
GOTO MENU
:GAMES
CD \GAMES
GAME.EXE
CD \
GOTO MENU
:END
CLS
ECHO Goodbye!
```

## CONFIG.SYS and AUTOEXEC.BAT

Every DOS system had these two critical files:

<div class="dos-window">
  <div class="dos-window-header">C:\CONFIG.SYS</div>
  <div class="dos-window-body">

```ini
DEVICE=C:\DOS\HIMEM.SYS
DEVICE=C:\DOS\EMM386.EXE NOEMS
DOS=HIGH,UMB
FILES=40
BUFFERS=20
LASTDRIVE=Z
```

  </div>
</div>

<div class="dos-window">
  <div class="dos-window-header">C:\AUTOEXEC.BAT</div>
  <div class="dos-window-body">

```batch
@ECHO OFF
PATH C:\DOS;C:\WINDOWS;C:\TOOLS
SET TEMP=C:\TEMP
PROMPT $P$G
DOSKEY
MOUSE.COM
C:\DOS\SMARTDRV.EXE
```

  </div>
</div>

## Pro Tips

<div class="well">
<strong>Tip:</strong> Use <code>DOSKEY</code> to get command history with the up/down arrow keys. Without it, you're retyping everything.
</div>

<div class="well">
<strong>Tip:</strong> The <code>PROMPT $P$G</code> command shows the current directory in your prompt. The default <code>C&gt;</code> tells you nothing about where you are.
</div>

For more DOS nostalgia, visit the [FreeDOS Project](https://www.freedos.org/) - a complete, free DOS-compatible operating system.
