       IDENTIFICATION DIVISION.
       PROGRAM-ID. PAO.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01 DINHEIRO PIC 99 VALUE 10.
       01 PAES     PIC 99 VALUE 0.
       PROCEDURE DIVISION.
           PERFORM UNTIL DINHEIRO < 3
               SUBTRACT 3 FROM DINHEIRO
               ADD 1 TO PAES
           END-PERFORM
           IF PAES = 3
               DISPLAY PAES " paes, sobra " DINHEIRO
           END-IF
           STOP RUN.
