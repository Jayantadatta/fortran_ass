program a7q4
    implicit none
    integer :: i, k
    real(8) :: a(6,7), row(7), x(6), y(6), err
    open(10, file='in7q4.txt')
    open(20, file='out7q4.txt')
    do i = 1, 6
        read(10,*) row
        k = maxloc(abs(row(1:6)), 1)
        a(k,:) = row
    end do
    write(20,*) 'Rearranged system'
    write(20,'(7f8.1)') (a(i,:), i = 1, 6)
    write(20,'(a)') '   k         x1         x2         x3         x4         x5         x6      Error'
    x = 0
    do k = 1, 100
        y = x
        do i = 1, 6
            x(i) = x(i) + (a(i,7) - sum(a(i,1:6)*x))/a(i,i)
        end do
        err = maxval(abs(x - y))
        write(20,'(i4, 7f11.6)') k, x, err
        if (err < 1d-3) exit
    end do
end program a7q4
