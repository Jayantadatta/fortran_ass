program a6q4
    implicit none
    integer :: n, b, q, k, i, t, nt, back, a(0:40)
    open(10, file='in_a6q4.txt')
    open(20, file='out_a6q4.txt')
    read(10,*) nt
    do t = 1, nt
        read(10,*) n, b
        q = n
        k = 0
        do while (q /= 0)
            a(k) = mod(q, b)
            q = q/b
            k = k + 1
        end do
        write(20,'(a, i6, a, i4)') ' n = ', n, '   base b = ', b
        write(20,'(a, 40i3)') ' Base b expansion :', (a(i), i = k - 1, 0, -1)
        back = 0
        do i = k - 1, 0, -1
            back = back*b + a(i)
        end do
        write(20,'(a, i6)') ' Back to decimal  :', back
        if (back == n) then
            write(20,*) 'Verified: the original number is obtained.'
        else
            write(20,*) 'Not verified.'
        end if
        write(20,*)
    end do
end program a6q4
