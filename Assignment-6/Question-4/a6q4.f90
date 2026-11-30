program a6q4
    implicit none
    integer :: n, b, q, k, i, t, back, a(0:40)
    open(10, file='in_a6q4.txt')
    open(20, file='out_a6q4.txt')
    do t = 1, 3
        read(10,*) n, b
        q = n
        k = 0
        back = 0
        do while (q /= 0)
            a(k) = mod(q, b)
            back = back + a(k)*b**k
            q = q/b
            k = k + 1
        end do
        write(20,*) 'n =', n, '  base =', b
        write(20,'(a, 40i3)') ' Expansion =', (a(i), i = k - 1, 0, -1)
        write(20,*) 'Back to decimal =', back
    end do
end program a6q4
