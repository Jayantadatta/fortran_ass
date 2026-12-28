program a7q3
    implicit none
    integer :: i, k
    real(8) :: a(4,5), x(4), y(4), err
    open(10, file='in7q3.txt')
    open(20, file='out7q3.txt')
    read(10,*) (a(i,:), i = 1, 4)
    write(20,'(a)') '   k         T1         T2         T3         T4      Error'
    x = 0
    do k = 1, 100
        y = x
        do i = 1, 4
            x(i) = y(i) + (a(i,5) - sum(a(i,1:4)*y))/a(i,i)
        end do
        err = maxval(abs(x - y))
        write(20,'(i4, 5f11.6)') k, x, err
        if (err < 1d-3) exit
    end do
end program a7q3
